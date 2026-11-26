import type { PrismaClient } from "@prisma/client";
import type { DefaultItemCategory } from "@/constants/priceItems";

/**
 * Merge a starter item list into the price calculator without dropping
 * anything an admin added: misspelt categories are renamed, matching items
 * take the starter spelling, and missing categories and items are added at
 * price 0. Safe to repeat. Shared by src/lib/bootstrap.ts and prisma/seed.ts,
 * so it takes the client and list as arguments (type-only imports here).
 */
export async function mergeItemCategories(
  prisma: PrismaClient,
  defaults: DefaultItemCategory[]
) {
  const key = (name: string) => name.trim().toLowerCase();
  const existing = await prisma.itemCategory.findMany({ include: { items: true } });
  let nextOrder = existing.reduce((max, c) => Math.max(max, c.order + 1), 0);
  let added = 0;

  for (const category of defaults) {
    const names = [category.name, ...(category.aliases ?? [])].map(key);
    const match = existing.find((c) => names.includes(key(c.name)));

    if (!match) {
      await prisma.itemCategory.create({
        data: {
          name: category.name,
          order: nextOrder++,
          items: {
            create: category.items.map((name, order) => ({ name, price: 0, order })),
          },
        },
      });
      added += category.items.length;
      continue;
    }

    if (match.name !== category.name) {
      await prisma.itemCategory.update({
        where: { id: match.id },
        data: { name: category.name },
      });
    }

    let itemOrder = match.items.reduce((max, i) => Math.max(max, i.order + 1), 0);
    for (const name of category.items) {
      const item = match.items.find((i) => key(i.name) === key(name));
      if (item) {
        if (item.name !== name) {
          await prisma.priceItem.update({ where: { id: item.id }, data: { name } });
        }
      } else {
        await prisma.priceItem.create({
          data: { categoryId: match.id, name, price: 0, order: itemOrder++ },
        });
        added += 1;
      }
    }

    // Admin-added items outside the starter list keep their name, capitalised.
    for (const item of match.items) {
      const capitalised = item.name.charAt(0).toUpperCase() + item.name.slice(1);
      if (capitalised !== item.name && !category.items.some((n) => key(n) === key(item.name))) {
        await prisma.priceItem.update({ where: { id: item.id }, data: { name: capitalised } });
      }
    }
  }

  return added;
}
