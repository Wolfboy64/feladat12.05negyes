import React, { useEffect, useMemo, useState } from "react";

// Példa JSON adatok — tetszőlegesen bővíthető vagy külső fájlból betölthető
const DATA = [
  { id: 1, title: "Alma", description: "Friss piros alma", tags: ["gyümölcs", "egészség"] },
  { id: 2, title: "Banán", description: "Érett banán", tags: ["gyümölcs", "energia"] },
  { id: 3, title: "Cseresznye", description: "Édes cseresznye", tags: ["gyümölcs"] },
  { id: 4, title: "Dinnye", description: "Nyári dinnye", tags: ["gyümölcs", "nyár"] },
  { id: 5, title: "Eper", description: "Friss eper a kertből", tags: ["gyümölcs", "desszert"] },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce: csak 250ms után frissítjük a szűrőt — a felhasználói élmény miatt
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 250);
    return () => clearTimeout(t);
  }, [query]);

  // Szűrés: title, description és tags ellenőrzése kisbetűssé alakítva
  const filtered = useMemo(() => {
    if (!debouncedQuery) return DATA;
    const q = debouncedQuery.toLowerCase();
    return DATA.filter((item) => {
      if (item.title.toLowerCase().includes(q)) return true;
      if (item.description.toLowerCase().includes(q)) return true;
      if (item.tags.some((t) => t.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [debouncedQuery]);

  // Egyszerű highlight funkció: a találatot <mark>-be teszi
  const highlight = (text) => {
    if (!debouncedQuery) return text;
    const q = debouncedQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // escape regex
    const re = new RegExp(`(${q})`, "ig");
    const parts = String(text).split(re);
    return parts.map((part, i) =>
      re.test(part) ? (
        <mark key={i} className="bg-yellow-200/80 rounded px-0.5">{part}</mark>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Keresés JSON adatokban</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300/70">Írd be a keresendő kifejezést — a találatok élőben szűrődnek.</p>
        </header>

        <label className="block mb-4">
          <input
            type="search"
            placeholder="Keresés (pl. 'eper', 'gyümölcs')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded border border-slate-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400 dark:bg-slate-800 dark:border-slate-700"
          />
        </label>

        <div className="mb-4 text-sm text-slate-600 dark:text-slate-300/80">Találatok: <strong>{filtered.length}</strong></div>

        <ul className="space-y-3">
          {filtered.map((item) => (
            <li key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:bg-slate-800 dark:border-slate-700">
              <h2 className="text-lg font-medium">{highlight(item.title)}</h2>
              <p className="text-sm mt-1">{highlight(item.description)}</p>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-300/80">Címkék: {item.tags.map((t, i) => <span key={i} className="inline-block mr-2">{highlight(t)}</span>)}</div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <div className="mt-6 text-center text-slate-500 dark:text-slate-400">Nincs találat a keresésre.</div>
        )}

        <footer className="mt-8 text-xs text-slate-500 dark:text-slate-400">Tippek: a keresés kis- és nagybetű független, és title/description/tags mezőkben is keres.</footer>
      </div>
    </div>
  );
}
