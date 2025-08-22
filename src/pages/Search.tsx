import Layout from "../components/Layout";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

type Item = {
  id: number | string;
  title: string;
  price?: number;
  thumbnail?: string;
};

export default function Search() {
  const { query = "" } = useParams();
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setError(null);
        setItems(null);
        const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
          query
        )}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!alive) return;
        const list: Item[] = Array.isArray(json?.products) ? json.products : [];
        setItems(list);
      } catch (e: any) {
        if (!alive) return;
        console.error("DummyJSON search error:", e);
        setError(String(e?.message || e));
        setItems([]);
      }
    })();
    return () => {
      alive = false;
    };
  }, [query]);

  return (
    <Layout>
      <h2>Resultados para “{query}”</h2>

      {!items && !error && <p>Cargando…</p>}
      {error && <p>Ocurrió un error: {error}</p>}
      {items && items.length === 0 && <p>Sin resultados.</p>}
      {items && items.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "16px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 12,
          }}
        >
          {items.map((it) => (
            <li key={it.id} className="card" style={{ overflow: "hidden" }}>
              <img
                src={it.thumbnail}
                alt={it.title}
                width={320}
                height={180}
                loading="lazy"
                decoding="async"
                style={{ width: "100%", height: 180, objectFit: "cover" }}
              />
              <div style={{ padding: 12 }}>
                <div style={{ fontWeight: 700, lineHeight: 1.2 }}>{it.title}</div>
                {"price" in it && <div style={{ opacity: 0.9 }}>${it.price}</div>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
