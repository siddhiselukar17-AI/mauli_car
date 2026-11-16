import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { createServer } from 'node:net';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Address, Order, Product, User } from '../src/models';
import { api } from '../../client/lib/api';

// Uses isolated QA records only; never reseeds or changes existing catalogue/users.
const run = `qa-${randomUUID()}`;
const password = randomUUID() + 'Aa1!';
const userIds: string[] = [];
const results: { name: string; pass: boolean; detail?: string }[] = [];
const nativeFetch = globalThis.fetch;
let base = '';
let child: ReturnType<typeof spawn> | undefined;
const check = async (name: string, work: () => Promise<void>) => {
  try { await work(); results.push({ name, pass: true }); console.log(`PASS ${name}`); }
  catch (e) { results.push({ name, pass: false, detail: e instanceof Error ? e.message : 'failed' }); console.log(`FAIL ${name}: ${results.at(-1)?.detail}`); }
};
async function request(url: string, method = 'GET', data?: unknown, cookie?: string) {
  const r = await nativeFetch(base + url, { method, headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) }, body: data === undefined ? undefined : JSON.stringify(data), signal: AbortSignal.timeout(12000) });
  return { status: r.status, cookie: r.headers.get('set-cookie') || '', data: await r.json().catch(() => null) };
}
async function main() {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
  const uri = process.env.MONGODB_URI;
  if (!uri || new URL(uri).pathname !== '/auto_ecommerce_demo') throw new Error('Requires the independent auto_ecommerce_demo database');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  assert.equal(mongoose.connection.name, 'auto_ecommerce_demo');
  console.log('Connected: auto_ecommerce_demo');
  const probe = createServer();
  await new Promise<void>((resolve, reject) => { probe.once('error', reject); probe.listen(0, '127.0.0.1', resolve); });
  const port = (probe.address() as { port: number }).port;
  await new Promise<void>((resolve, reject) => probe.close(e => e ? reject(e) : resolve()));
  base = `http://127.0.0.1:${port}/api`;
  child = spawn(process.execPath, [path.resolve(__dirname, '../dist/index.js')], { cwd: path.resolve(__dirname, '..'), env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  let ready = false;
  for (let i = 0; i < 50; i++) {
    if (child.exitCode !== null) throw new Error('QA server exited before becoming ready');
    try { const r = await request('/products?limit=1'); if (r.status === 200 && /^[a-f0-9]{24}$/.test(r.data.products[0]?._id)) { ready = true; break; } } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  if (!ready) throw new Error('QA server did not connect to MongoDB');
  let a = '', b = '', admin = '', addressId = '', orderId = '', fixture = '';
  const emailA = `${run}-a@example.invalid`, emailB = `${run}-b@example.invalid`;
  await check('health', async () => { assert.equal((await request('/health')).status, 200); });
  await check('registration + HttpOnly cookie', async () => { const r = await request('/auth/register', 'POST', { email: emailA, password, name: 'QA customer A' }); assert.equal(r.status, 201); userIds.push(r.data.id); assert.match(r.cookie, /HttpOnly/i); assert.match(r.cookie, /SameSite=Lax/i); a = r.cookie.split(';')[0]; });
  await check('duplicate registration rejected', async () => { assert.equal((await request('/auth/register', 'POST', { email: emailA, password })).status, 409); });
  await check('wrong password rejected', async () => { assert.equal((await request('/auth/login', 'POST', { email: emailA, password: password + 'wrong' })).status, 401); });
  await check('login + profile', async () => { const r = await request('/auth/login', 'POST', { email: emailA, password }); assert.equal(r.status, 200); a = r.cookie.split(';')[0]; const me = await request('/me', 'GET', undefined, a); assert.equal(me.data.email, emailA); assert.equal(me.data.passwordHash, undefined); });
  await check('profile edit', async () => { const r = await request('/me', 'PATCH', { email: emailA, name: 'QA updated' }, a); assert.equal(r.status, 200); assert.equal(r.data.name, 'QA updated'); });
  await check('second customer registration', async () => { const r = await request('/auth/register', 'POST', { email: emailB, password }); assert.equal(r.status, 201); userIds.push(r.data.id); b = r.cookie.split(';')[0]; });
  const adminUser = await User.create({ email: `${run}-admin@example.invalid`, passwordHash: await bcrypt.hash(password, 12), role: 'admin', name: 'QA temporary admin' }); userIds.push(adminUser.id);
  await check('admin login', async () => { const r = await request('/auth/login', 'POST', { email: adminUser.email, password }); assert.equal(r.status, 200); admin = r.cookie.split(';')[0]; });
  for (const route of ['/me', '/addresses', '/orders', '/admin/products', '/admin/customers', '/admin/orders', '/admin/dashboard']) await check(`anonymous ${route} denied`, async () => { assert.equal((await request(route)).status, 401); });
  for (const route of ['/admin/products', '/admin/customers', '/admin/orders', '/admin/dashboard']) await check(`customer ${route} denied`, async () => { assert.equal((await request(route, 'GET', undefined, a)).status, 403); });
  const all = (await request('/products?limit=1000')).data;
  await check('Mongo product listing + detail', async () => { assert.ok(all.products.length >= 8); assert.match(all.products[0]._id, /^[a-f0-9]{24}$/); assert.equal((await request('/products/' + all.products[0].slug)).status, 200); });
  for (const sort of ['price-asc', 'price-desc', 'name']) await check(`sort ${sort}`, async () => { const ps = (await request('/products?limit=1000&sort=' + sort)).data.products; const vals = ps.map((p: any) => sort === 'name' ? p.name : p.price); const expected = [...vals].sort(sort === 'name' ? undefined : (x: number, y: number) => sort === 'price-desc' ? y - x : x - y); assert.deepEqual(vals, expected); });
  await check('combined search/category/brand/price', async () => { const p = all.products[0]; const q = new URLSearchParams({ search: p.name, category: p.category, brand: p.brand, priceMin: String(p.price), priceMax: String(p.price) }); const r = await request('/products?' + q); assert.equal(r.status, 200); assert.ok(r.data.products.some((x: any) => x._id === p._id)); assert.ok(r.data.products.every((x: any) => x.brand === p.brand && x.category === p.category && x.price === p.price)); });
  await check('pagination totals and nonoverlap', async () => { const p1 = (await request('/products?page=1&limit=3&sort=name')).data; const p2 = (await request('/products?page=2&limit=3&sort=name')).data; assert.equal(p1.total, all.total); assert.equal(p2.products.length, 3); assert.ok(p2.products.every((p: any) => !p1.products.some((x: any) => x._id === p._id))); });
  await check('empty search', async () => { assert.equal((await request('/products?search=' + run)).data.total, 0); });
  await check('literal special-character search', async () => { assert.equal((await request('/products?search=%5B')).status, 200); });
  await check('invalid pagination rejected', async () => { assert.equal((await request('/products?page=-1')).status, 400); });
  await check('invalid price rejected', async () => { assert.equal((await request('/products?priceMin=abc')).status, 400); });
  const address = { label: 'QA', fullName: 'QA customer', line1: 'QA fixture street', city: 'QA city', postalCode: '000000', country: 'India' };
  await check('address create/edit', async () => { const r = await request('/addresses', 'POST', address, a); assert.equal(r.status, 201); addressId = r.data._id; assert.equal((await request('/addresses/' + addressId, 'PATCH', { city: 'Updated city' }, a)).status, 200); });
  await check('address isolation', async () => { assert.equal((await request('/addresses', 'GET', undefined, b)).data.length, 0); assert.equal((await request('/addresses/' + addressId, 'PATCH', { city: 'bad' }, b)).status, 404); assert.equal((await request('/addresses/' + addressId, 'DELETE', undefined, b)).status, 404); });
  await check('admin product create/edit', async () => { const r = await request('/admin/products', 'POST', { name: run, slug: run, sku: run, description: 'Temporary QA fixture', category: 'Filters', brand: 'QA', price: 123, stockQuantity: 5, images: [], specifications: {} }, admin); assert.equal(r.status, 201); fixture = r.data._id; const edit = await request('/admin/products/' + fixture, 'PATCH', { price: 125, stockQuantity: 5 }, admin); assert.equal(edit.data.price, 125); });
  const orderData = { items: [{ productId: fixture, quantity: 2 }], addressId, paymentMethod: 'demo', total: 1 };
  await check('checkout uses trusted price and decrements stock', async () => { const r = await request('/orders', 'POST', orderData, a); assert.equal(r.status, 201); orderId = r.data._id; assert.equal(r.data.total, 250); assert.equal((await Product.findById(fixture)).stockQuantity, 3); });
  await check('order history/detail + ownership', async () => { assert.ok((await request('/orders', 'GET', undefined, a)).data.some((o: any) => o._id === orderId)); assert.equal((await request('/orders/' + orderId, 'GET', undefined, a)).status, 200); assert.equal((await request('/orders/' + orderId, 'GET', undefined, b)).status, 404); assert.equal((await request('/orders', 'GET', undefined, b)).data.length, 0); });
  await check('foreign checkout address rejected', async () => { assert.equal((await request('/orders', 'POST', orderData, b)).status, 404); });
  await check('empty checkout address rejected', async () => { assert.equal((await request('/orders', 'POST', { items: [{ productId: fixture, quantity: 1 }], shippingAddress: {}, paymentMethod: 'demo' }, a)).status, 400); });
  await check('partial reservation rollback', async () => { const before = (await Product.findById(fixture)).stockQuantity; const r = await request('/orders', 'POST', { ...orderData, items: [{ productId: fixture, quantity: 1 }, { productId: fixture, quantity: 9999 }] }, a); assert.equal(r.status, 400); assert.equal((await Product.findById(fixture)).stockQuantity, before); });
  await Product.findByIdAndUpdate(fixture, { stockQuantity: 2 });
  await check('concurrent stock requests cannot oversell', async () => { const reqs = await Promise.all(Array.from({ length: 5 }, () => request('/orders', 'POST', { ...orderData, items: [{ productId: fixture, quantity: 1 }] }, a))); assert.equal(reqs.filter(r => r.status === 201).length, 2); assert.equal(reqs.filter(r => r.status === 400).length, 3); assert.equal((await Product.findById(fixture)).stockQuantity, 0); });
  await check('negative inventory rejected', async () => { assert.equal((await request('/admin/products/' + fixture, 'PATCH', { stockQuantity: -1 }, admin)).status, 400); });
  await check('admin details and metrics', async () => { for (const route of ['/admin/products/' + fixture, '/admin/customers/' + userIds[0], '/admin/orders/' + orderId, '/admin/dashboard']) assert.equal((await request(route, 'GET', undefined, admin)).status, 200); });
  await check('order status updates including cancelled', async () => { for (const status of ['processing', 'shipped', 'cancelled']) { assert.equal((await request('/admin/orders/' + orderId, 'PATCH', { status }, admin)).status, 200); assert.equal((await request('/orders/' + orderId, 'GET', undefined, a)).data.status, status); } });
  await check('invalid object id returns 400', async () => { assert.equal((await request('/orders/not-an-id', 'GET', undefined, a)).status, 400); });
  await check('client handles successful empty delete response', async () => { globalThis.fetch = (input, init) => nativeFetch(base + new URL(String(input)).pathname.replace(/^\/api/, '') + new URL(String(input)).search, { ...init, headers: { ...init?.headers, cookie: a } }); await api.deleteAddress(addressId); assert.equal(await Address.countDocuments({ _id: addressId }), 0); });
  await check('client handles product deactivation response', async () => { globalThis.fetch = (input, init) => nativeFetch(base + new URL(String(input)).pathname.replace(/^\/api/, '') + new URL(String(input)).search, { ...init, headers: { ...init?.headers, cookie: admin } }); await api.deleteProduct(fixture); assert.equal((await Product.findById(fixture)).active, false); });
  await check('logout clears cookie', async () => { const r = await request('/auth/logout', 'POST', undefined, a); assert.equal(r.status, 200); assert.match(r.cookie, /token=;/); assert.equal((await request('/me')).status, 401); });
}
main().catch(() => { console.error('QA infrastructure failed; verify local database and API availability.'); process.exitCode = 1; }).finally(async () => {
  globalThis.fetch = nativeFetch;
  if (mongoose.connection.readyState === 1) {
    // Exact IDs and this run's namespace only. Do not restore/reseed any user data.
    const created = await User.find({ email: { $in: [`${run}-a@example.invalid`, `${run}-b@example.invalid`, `${run}-admin@example.invalid`] } }).select('_id');
    const ids = created.map(u => u._id);
    await Order.deleteMany({ userId: { $in: ids } }); await Address.deleteMany({ userId: { $in: ids } }); await User.deleteMany({ _id: { $in: ids } });
    await Product.deleteMany({ sku: run });
    console.log('Cleaned only this run\'s QA records.'); await mongoose.disconnect();
  }
  child?.kill();
  const failed = results.filter(r => !r.pass); console.log(JSON.stringify({ passed: results.length - failed.length, failed }, null, 2));
  if (failed.length) process.exitCode = 1;
});
