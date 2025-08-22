// src/pages/Item.tsx
import Layout from "../components/Layout";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Product = {
  id: number | string;
  title: string;
  description?: string;
  price?: number;
  brand?: string;
  category?: string;
  thumbnail?: string;
  images?: string[];
};

async function fetchDummyById(id: string | number): Promise<Product | null> {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data;
  } catch {
    return null;
  }
}

async function fetchDummyFirstByQuery(q: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const products = Array.isArray(data?.products) ? data.products : [];
    return products[0] ?? null;
  } catch {
    return null;
  }
}

export default function Item() {
  const { id = "" } = useParams();
  const [state, setState] = useState<"loading" | "error" | "done">("loading");
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      setState("loading");
      const isNumeric = !Number.isNaN(Number(id));
      const data = isNumeric
        ? await fetchDummyById(id!)
        : await fetchDummyFirstByQuery(String(id));

      if (!alive) return;
      if (data) {
        setProduct(data);
        setState("done");
      } else {
        setState("error");
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  return (
    <Layout>
      {state === "loading" && <p>Cargando…</p>}
      {state === "error" && <p>No se encontró el producto.</p>}
      {state === "done" && product && (
        <article
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "minmax(260px, 520px) 1fr",
            alignItems: "start",
          }}
        >
          <div>
            <img
              src={product.images?.[0] ?? product.thumbnail}
              alt={product.title}
              style={{
                width: "100%",
                borderRadius: 12,
                objectFit: "cover",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            />
          </div>
          <div>
            <h2 style={{ marginTop: 0 }}>{product.title}</h2>
            {product.brand && (
              <div style={{ opacity: 0.9, marginBottom: 8 }}>
                Marca: <b>{product.brand}</b>
              </div>
            )}
            {product.category && (
              <div style={{ opacity: 0.9, marginBottom: 8 }}>
                Categoría: <b>{product.category}</b>
              </div>
            )}
            {typeof product.price !== "undefined" && (
              <div style={{ fontSize: 20, fontWeight: 700, margin: "12px 0" }}>
                ${product.price}
              </div>
            )}
            <p style={{ lineHeight: 1.6, opacity: 0.95 }}>
              {product.description || "Sin descripción."}
            </p>
            <div style={{ marginTop: 24 }}>
              <Link to="/">← Volver</Link>
            </div>
          </div>
        </article>
      )}
    </Layout>
  );
}
