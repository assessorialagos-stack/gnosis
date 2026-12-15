"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Resposta = { ok: boolean; erro?: string; feitos?: number; falhas?: number; restam?: number };

type Props = { ligado: boolean; copiaDeTeste: boolean; pendentes: number; recebidos: number };

/** Situação do e-mail de boas-vindas, envio de teste e envio para quem ainda não recebeu. */
export default function PainelEmail({ ligado, copiaDeTeste, pendentes, recebidos }: Props) {
  const router = useRouter();
  const [teste, setTeste] = useState("");
  const [aviso, setAviso] = useState("");
  const [ocupado, setOcupado] = useState(false);

  async function pedir(corpo: object): Promise<Resposta> {
    try {
      const r = await fetch("/api/inscricoes/boas-vindas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });
      return (await r.json()) as Resposta;
    } catch {
      return { ok: false, erro: "Sem resposta do site. Tente de novo." };
    }
  }

  async function enviarTeste(e: React.FormEvent) {
    e.preventDefault();
    setOcupado(true);
    setAviso("Enviando o teste…");
    const r = await pedir({ teste });
    setAviso(r.ok ? `Teste enviado para ${teste}.` : (r.erro ?? "O teste não foi enviado."));
    setOcupado(false);
  }

  async function enviarPendentes() {
    if (!window.confirm(`Enviar o e-mail de boas-vindas para quem ainda não recebeu (${pendentes})?`)) return;
    setOcupado(true);
    let total = 0;
    for (;;) {
      const r = await pedir({ pendentes: true });
      if (!r.ok) { setAviso(`${total} enviados. ${r.erro ?? "O envio parou."}`); break; }
      total += r.feitos ?? 0;
      if (r.falhas) { setAviso(`${total} enviados. Houve falha em ${r.falhas}; restam ${r.restam}.`); break; }
      if (!r.restam) { setAviso(`Pronto: ${total} enviados.`); break; }
      setAviso(`${total} enviados, restam ${r.restam}. Não feche esta página.`);
    }
    setOcupado(false);
    router.refresh();
  }

  return (
    <section className="pl-email">
      <h2>E-mail de boas-vindas</h2>
      <p>
        {ligado && copiaDeTeste
          ? "Cópia de teste: aqui só sai o e-mail de teste. Nenhum inscrito recebe nada."
          : ligado
          ? `Envio automático ligado. ${recebidos} já receberam e ${pendentes} ainda não.`
          : "Envio automático desligado: falta configurar a conta de e-mail na Vercel."}
      </p>
      {ligado && (
        <div className="pl-barra">
          <form onSubmit={enviarTeste}>
            <input type="email" required placeholder="E-mail para o teste" aria-label="E-mail para o teste" value={teste} onChange={(e) => setTeste(e.target.value)} />
            <button className="botao" type="submit" disabled={ocupado}>Enviar teste</button>
          </form>
          {pendentes > 0 && !copiaDeTeste && (
            <button className="botao" type="button" disabled={ocupado} onClick={enviarPendentes}>
              Enviar para quem ainda não recebeu ({pendentes})
            </button>
          )}
        </div>
      )}
      <p className="pl-contagem" role="status">{aviso}</p>
    </section>
  );
}
