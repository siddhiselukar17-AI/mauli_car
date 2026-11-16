import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Product, User } from './models';
import { demoProducts } from './demoProducts';

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI before seeding.');
  const demoPassword = process.env.DEMO_ACCOUNT_PASSWORD;
  if (!demoPassword || demoPassword.length < 12) throw new Error('Set DEMO_ACCOUNT_PASSWORD to at least 12 characters in server/.env before seeding.');
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.bulkWrite(demoProducts.map((product) => ({
    updateOne: { filter: { sku: product.sku }, update: { $set: product }, upsert: true },
  })));
  const passwordHash = await bcrypt.hash(demoPassword, 12);
  await User.updateOne({ email: 'customer@demo.local' }, { $set: { passwordHash, role: 'customer', name: 'Demo Customer' } }, { upsert: true });
  await User.updateOne({ email: 'admin@demo.local' }, { $set: { passwordHash, role: 'admin', name: 'Demo Admin' } }, { upsert: true });
  const productCount = await Product.countDocuments({ active: true });
  const categories = await Product.distinct('category', { active: true });
  console.log(`Seeded ${productCount} active demo products across ${categories.length} categories`);
  await mongoose.disconnect();
}

seed().catch(async (error) => { console.error(error.message); await mongoose.disconnect().catch(() => undefined); process.exit(1); });
