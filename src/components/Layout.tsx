// src/components/Layout.tsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/buttons";

type Props = { children?: React.ReactNode };

export default function Layout({ children }: Props) {
  const nav = useNavigate();

  return (
    <div>
      <header
        style={{
          position: "sticky",
          top: 0,
          background: "#0e0f12",
          borderBottom: "1px solid #262a30",
          zIndex: 5,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            padding: "12px 16px",
          }}
        >
          <Link to="/" style={{ fontWeight: 800 }}>
            N3 · Arquitectura
          </Link>

          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <Button onClick={() => nav("/search/notebook")}>Demo Search</Button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 16 }}>
        {children}
      </main>

      <footer
        className="container"
        style={{
          opacity: 0.7,
          padding: "24px 0",
          borderTop: "1px solid #262a30",
          marginTop: 24,
        }}
      >
        Hecho con React + Router + Recoil
      </footer>
    </div>
  );
}
