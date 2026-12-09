import { z } from 'zod';
import productsRaw from '../data/products.json';
import collectionsRaw from '../data/collections.json';
import settingsRaw from '../data/settings.json';

export const VariantSchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number(),
  compareAtPrice: z.number().nullable(),
  available: z.boolean(),
  optionValues: z.array(z.string()),
});

export const ProductSchema = z.object({
  id: z.string(),
  handle: z.string(),
  title: z.string(),
  vendor: z.string(),
  tags: z.array(z.string()),
  variants: z.array(VariantSchema),
  images: z.array(z.string()),
  metafields: z.object({
    ohms: z.string(),
    wattage: z.string(),
    capacity: z.string(),
    coilMaterial: z.string(),
  }),
});

export const CollectionSchema = z.object({
  handle: z.string(),
  title: z.string(),
  description: z.string(),
  productHandles: z.array(z.string()),
});

export type Product = z.infer<typeof ProductSchema>;
export type ProductVariant = z.infer<typeof VariantSchema>;
export type Collection = z.infer<typeof CollectionSchema>;

const products = z.array(ProductSchema).parse(productsRaw);
const collections = z.array(CollectionSchema).parse(collectionsRaw);

const rsFormatter = new Intl.NumberFormat('en-PK', {
  maximumFractionDigits: 0,
});

export function formatRs(amount: number): string {
  return `Rs. ${rsFormatter.format(amount)}`;
}

export function getSettings() {
  return settingsRaw;
}

export function getAllProducts(): Product[] {
  return products;
}

export function getCollection(handle: string): { collection: Collection; products: Product[] } {
  const found = collections.find((c) => c.handle === handle) || collections[0];
  const items = found.productHandles
    .map((h) => products.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p));
  return { collection: found, products: items };
}

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products.slice(0, 8);
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.vendor.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function getRelated(handle: string, limit = 4): Product[] {
  const current = getProduct(handle);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.handle !== handle && (p.vendor === current.vendor || p.tags[0] === current.tags[0]))
    .slice(0, limit);
}
