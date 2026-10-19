"use client";

import { useState, useSyncExternalStore } from "react";

type NetworkInformation = { saveData?: boolean };

// Só liga o vídeo em tela grande, sem "reduzir movimento" e sem economia de dados
function getSnapshot(): boolean {
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const connection = (
    navigator as Navigator & { connection?: NetworkInformation }
  ).connection;
  const saveData = connection?.saveData === true;
  return desktop && !reducedMotion && !saveData;
}

function subscribe(onChange: () => void): () => void {
  const queries = [
    window.matchMedia("(min-width: 1024px)"),
    window.matchMedia("(prefers-reduced-motion: reduce)"),
  ];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", onChange));
}

export function HeroVideo() {
  // No servidor o resultado é sempre "false": nenhum vídeo no HTML inicial
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const [ready, setReady] = useState(false);

  if (!enabled) return null;

  return (
    <video
      aria-hidden="true"
      tabIndex={-1}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={() => setReady(true)}
      className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src="/videos/hero-loop.mp4" type="video/mp4" />
    </video>
  );
}
