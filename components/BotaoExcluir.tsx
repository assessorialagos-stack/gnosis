"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Exclui um inscrito. Pede confirmação na própria linha, porque não dá para desfazer. */
export default function BotaoExcluir({ id, email }: { id: string; email: string }) {
  const router = useRouter();
  const [etapa, setEtapa] = useState<"parado" | "confirmar" | "excluindo">("parado");
  const [erro, setErro] = useState("");

  async function excluir() {
    setEtapa("excluindo");
    try {
      const r = await fetch("/api/inscricoes/excluir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const d = (await r.json()) as { ok: boolean; erro?: string };
      if (!d.ok) throw new Error(d.erro);
      router.refresh();
    } catch (e) {
      setErro((e instanceof Error && e.message) || "Não foi excluído. Tente de novo.");
      setEtapa("parado");
    }
  }

  if (etapa === "parado") {
    return (
      <>
        <button type="button" className="pl-excluir" aria-label={`Excluir ${email}`} onClick={() => { setErro(""); setEtapa("confirmar"); }}>Excluir</button>
        {erro && <span className="pl-erro" role="alert">{erro}</span>}
      </>
    );
  }
  return (
    <span className="pl-confirma">
      <button type="button" className="pl-excluir pl-sim" disabled={etapa === "excluindo"} aria-label={`Confirmar a exclusão de ${email}`} onClick={excluir}>
        {etapa === "excluindo" ? "Excluindo" : "Apagar de vez"}
      </button>
      <button type="button" className="pl-excluir" disabled={etapa === "excluindo"} onClick={() => setEtapa("parado")}>Cancelar</button>
    </span>
  );
}
