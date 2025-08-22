import { Link } from "react-router-dom";
import type { Item } from "../state/search";

type Props = { items: Item[] };

export default function ResultsList({ items }: Props) {
  if (!items?.length) return <p>Sin resultados.</p>;

  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 24,
      }}
    >
      {items.map((it) => (
        <li
          key={it.id}
          style={{
            background: "rgba(255,255,255,0.03)",
            borderRadius: 12,
            padding: 16,
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Link
            to={`/item/${encodeURIComponent(String(it.id))}`}
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
            aria-label={`Ver detalle de ${it.title}`}
          >
            {it.thumbnail && (
              <img
                src={it.thumbnail}
                alt={it.title}
                style={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  borderRadius: 8,
                  marginBottom: 12,
                }}
              />
            )}
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{it.title}</div>
            {typeof it.price !== "undefined" && (
              <div style={{ opacity: 0.9 }}>${it.price}</div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
