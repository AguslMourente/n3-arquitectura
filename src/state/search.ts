// src/state/search.ts
import { atom, selector } from "recoil";

export const queryAtom = atom<string>({
  key: "queryAtom",
  default: "",
});

export type Item = {
  id: string | number;
  title: string;
  price?: number;
  thumbnail?: string;
  address?: { state_name?: string };
};

const toLower = (s: string) => (s || "").toLowerCase().trim();

function mapDummy(list: any[]): Item[] {
  return list.map((p: any) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    thumbnail: p.thumbnail,
    address: { state_name: "" },
  }));
}

async function dummySearch(q: string): Promise<Item[]> {
  const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return mapDummy(Array.isArray(data?.products) ? data.products : []);
  } catch {
    return [];
  }
}

async function dummyCategory(cat: string): Promise<Item[]> {
  const url = `https://dummyjson.com/products/category/${encodeURIComponent(cat)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return mapDummy(Array.isArray(data?.products) ? data.products : []);
  } catch {
    return [];
  }
}

export const resultsSel = selector<Item[]>({
  key: "resultsSel",
  get: async ({ get }) => {
    const raw = (get(queryAtom) || "").trim();
    if (!raw) return [];

    const q = toLower(raw);
    // 1) probar búsqueda directa y algunos sinónimos básicos
    const tries = new Set<string>([q]);
    if (q === "notebook" || q === "notebooks") {
      tries.add("laptop");
      tries.add("macbook");
    }

    for (const t of tries) {
      const r = await dummySearch(t);
      if (r.length > 0) return r;
    }

    // 2) fallback garantizado: laptops (para notebook)
    const cat = (q.includes("phone") || q.includes("iphone") || q.includes("android"))
      ? "smartphones"
      : "laptops";

    const byCat = await dummyCategory(cat);
    return byCat; // si igual no hay, será []
  },
});
