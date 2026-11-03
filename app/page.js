"use client";

import { useEffect, useState } from "react";

const INTERVALO_MS = 500;

const fontes = [
  "Arial, Helvetica, sans-serif",
  "Georgia, serif",
  "'Courier New', Courier, monospace",
  "Impact, 'Arial Black', sans-serif",
  "'Brush Script MT', cursive",
  "'Trebuchet MS', Verdana, sans-serif",
];

const cores = [
  "#ff6b6b",
  "#ffd93d",
  "#6bcb77",
  "#4d96ff",
  "#c77dff",
  "#ff9f1c",
  "#2ec4b6",
];

export default function Home() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndice((i) => i + 1), INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <h1
      style={{
        fontFamily: fontes[indice % fontes.length],
        color: cores[indice % cores.length],
      }}
    >
      Pedro Paulo
    </h1>
  );
}
