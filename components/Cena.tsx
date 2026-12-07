"use client";

import { useEffect, useRef } from "react";
import { ARVORE_PATHS } from "./arvore-paths";

/**
 * A árvore nasce do livro (antigo abertura.js): o tronco cresce, as folhas se abrem
 * do centro para fora, e o livro 3D acompanha o cursor.
 */
export default function Cena() {
  const cenaRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const volRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cena = cenaRef.current, svg = svgRef.current, vol = volRef.current;
    if (!cena || !svg || !vol) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    svg.querySelectorAll("path").forEach((p) => {
      const b = p.getBBox();
      if (b.width > 40 || b.height > 40) { p.classList.add("tronco"); return; }
      const dx = b.x + b.width / 2 - 139.4, dy = b.y + b.height / 2 - 115;
      p.classList.add("folha");
      p.style.setProperty("--d", Math.round(550 + Math.sqrt(dx * dx + dy * dy) * 11) + "ms");
    });
    svg.classList.add("anima");

    // o livro acompanha o cursor
    const abertura = cena.closest<HTMLElement>(".abertura");
    if (!abertura || !matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const r = cena.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / r.width));
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / r.height));
      vol.style.setProperty("--ry", (24 + x * 9).toFixed(1) + "deg");
      vol.style.setProperty("--rx", (-y * 5).toFixed(1) + "deg");
    };
    abertura.addEventListener("pointermove", move);
    return () => abertura.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="cena" ref={cenaRef} role="img" aria-label="A árvore da Gnosis nasce de um exemplar de Tempo e Eternidade">
      <svg ref={svgRef} viewBox="46 30 187 198" aria-hidden="true">
        <g>
          {ARVORE_PATHS.map((d, i) => <path key={i} d={d} />)}
        </g>
      </svg>
      <div className="sombra" />
      <div className="vol" ref={volRef}>
        <div className="lombada" />
        <div className="frente" />
      </div>
    </div>
  );
}
