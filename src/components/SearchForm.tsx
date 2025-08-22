// src/components/SearchForm.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField } from "../ui/text-field";
import { Button } from "../ui/buttons";

// sinónimos / alias → término canónico
const SYNONYMS: Record<string, string> = {
  notebook: "laptop",
  notebooks: "laptops",
  mac: "macbook",
};

function normalizeInput(v: string) {
  const k = (v || "").toLowerCase().trim();
  return SYNONYMS[k] ?? v.trim();
}

export default function SearchForm() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = normalizeInput(q);
    if (!v) return;
    navigate(`/search/${encodeURIComponent(v)}`);
  }

  return (
    <form onSubmit={onSubmit} role="search" aria-labelledby="label">
      <label id="label" className="sr-only" htmlFor="q">
        Buscar productos
      </label>
      <div style={{ display: "flex", gap: 8 }}>
        <TextField
          id="q"
          value={q}
          onChange={(e: any) => setQ(e.target.value)}
          placeholder="Buscar productos…"
        />
        <Button type="submit">Buscar</Button>
      </div>
    </form>
  );
}
