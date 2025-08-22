// src/router/index.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/home";      // si lo tenés como Home.tsx, cambia a: ../pages/Home
import Search from "../pages/Search";
import Item from "../pages/Item";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search/:query" element={<Search />} />
      <Route path="/item/:id" element={<Item />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
