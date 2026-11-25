import { Product } from './models';

type CrmItem = { id: string; name: string; description: string | null; brand: string; model?: string; category?: string; mrp?: number; price: number; images?: string[]; warranty?: string | null; availableQty?: number; inStock: boolean; fitsModels?: unknown[] };

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

async function fetchAll(base: string): Promise<CrmItem[]> {
  const out: CrmItem[] = [];
  for (let page = 1; page <= 200; page++) {
    const res = await fetch(`${base}/api/public/website/products?limit=100&page=${page}`);
    if (!res.ok) throw new Error(`CRM feed returned ${res.status}`);
    const body = (await res.json()) as { items: CrmItem[]; pagination: { totalPages: number } };
    out.push(...body.items);
    if (page >= body.pagination.totalPages) break;
  }
  return out;
}

// One-way mirror of products the CRM admin has toggled "Show on website".
// shortcut: stock is overwritten from the CRM on each sync (CRM is the source of truth), upgrade to a reservation ledger if online orders must hold stock between syncs.
export async function syncFromCrm(base: string) {
  // A zero price means the CRM row is incomplete; never list it for sale.
  const items = (await fetchAll(base)).filter((i) => i.price > 0);
  const ids = items.map((i) => i.id);
  for (const i of items) {
    const suffix = i.id.slice(-6);
    await Product.updateOne(
      { externalProductId: i.id },
      {
        $set: {
          name: i.name, description: i.description || `${i.brand} ${i.model || ''}`.trim(), category: i.category || 'Other', brand: i.brand,
          price: i.price, compareAtPrice: i.mrp && i.mrp > i.price ? i.mrp : undefined,
          images: (i.images || []).filter(Boolean), stockQuantity: i.availableQty ?? (i.inStock ? 1 : 0), active: true,
          specifications: { ...(i.model ? { Model: i.model } : {}), ...(i.warranty ? { Warranty: i.warranty } : {}) },
        },
        $setOnInsert: { slug: `${slugify(i.name)}-${suffix}`, sku: `MCW-${suffix.toUpperCase()}` },
      },
      { upsert: true },
    );
  }
  // Anything no longer published in the CRM disappears from the storefront.
  const hidden = await Product.updateMany({ externalProductId: { $exists: true, $nin: ids } }, { $set: { active: false } });
  console.log(`CRM sync: ${items.length} published, ${hidden.modifiedCount} hidden`);
}

export function startCrmSync(base: string, everyMs = 5 * 60_000) {
  const run = () => syncFromCrm(base).catch((e) => console.warn('CRM sync failed:', e.message));
  run();
  setInterval(run, everyMs).unref();
}
