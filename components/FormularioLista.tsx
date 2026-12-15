"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FocusEvent, type FormEvent } from "react";
import { GNOSIS } from "@/lib/config";

type Campo = "nome" | "email" | "aceite";
const CAMPOS: Campo[] = ["nome", "email", "aceite"];

type Controles = { nome: HTMLInputElement; email: HTMLInputElement; aceite: HTMLInputElement; whatsapp: HTMLInputElement };

const MENSAGEM: Record<Campo, (c: HTMLInputElement) => string> = {
  nome: (c) => (c.value.trim() ? "" : "Escreva seu nome."),
  email: (c) =>
    !c.value.trim()
      ? "Escreva seu e-mail para receber o PDF."
      : c.validity.valid
        ? ""
        : "Confira o e-mail. O formato é nome@exemplo.com.",
  aceite: (c) => (c.checked ? "" : "Marque o aceite para receber o PDF."),
};

/** Formulário da lista de espera (antigo lista.js): valida e envia POST em JSON. */
export default function FormularioLista() {
  const router = useRouter();
  const [erros, setErros] = useState<Record<Campo, string>>({ nome: "", email: "", aceite: "" });
  const [erroEnvio, setErroEnvio] = useState("");
  const [enviando, setEnviando] = useState(false);

  function confere(id: Campo, campo: HTMLInputElement) {
    const m = MENSAGEM[id](campo);
    setErros((e) => ({ ...e, [id]: m }));
    return !m;
  }

  // depois do primeiro erro, o campo volta a ser conferido ao sair dele
  const reconfere = (id: Campo) => (e: FocusEvent<HTMLInputElement> | React.ChangeEvent<HTMLInputElement>) => {
    if (erros[id]) confere(id, e.currentTarget);
  };

  async function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const c = ev.currentTarget.elements as unknown as Controles;
    const ruins = CAMPOS.filter((id) => !confere(id, c[id]));
    if (ruins.length) { c[ruins[0]].focus(); return; }
    if (!GNOSIS.FORM_ENDPOINT) { router.push("/obrigado"); return; } // prévia: nada é enviado

    const dados: Record<string, string | boolean> = {
      nome: c.nome.value.trim(),
      email: c.email.value.trim(),
      whatsapp: c.whatsapp.value.trim(),
      aceite: true,
      aceite_em: new Date().toISOString(),
    };
    new URLSearchParams(location.search).forEach((v, k) => { if (/^utm_/.test(k)) dados[k] = v; });

    setEnviando(true);
    setErroEnvio("");
    try {
      const r = await fetch(GNOSIS.FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(dados),
      });
      if (!r.ok) throw new Error(String(r.status));
      router.push("/obrigado");
    } catch {
      setErroEnvio("A inscrição não foi enviada. Verifique a conexão e tente de novo.");
      setEnviando(false);
    }
  }

  return (
    <form id="lista" noValidate onSubmit={enviar}>
      <div className="campos">
        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" autoComplete="name" required aria-describedby="e-nome" aria-invalid={erros.nome ? "true" : "false"} onBlur={reconfere("nome")} />
          <span className="erro" id="e-nome" role="alert">{erros.nome}</span>
        </div>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="e-email" aria-invalid={erros.email ? "true" : "false"} onBlur={reconfere("email")} />
          <span className="erro" id="e-email" role="alert">{erros.email}</span>
        </div>
        <div className="campo largo">
          <label htmlFor="whatsapp">WhatsApp <span>(opcional)</span></label>
          <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
      </div>
      <label className="aceite">
        <input type="checkbox" id="aceite" name="aceite" required aria-describedby="e-aceite" aria-invalid={erros.aceite ? "true" : "false"} onChange={reconfere("aceite")} />
        <span>Aceito receber o PDF, as novidades e os próximos lançamentos da Editora Gnosis, conforme a <Link href="/privacidade">política de privacidade</Link>. Posso sair da lista quando quiser.</span>
      </label>
      <span className="erro" id="e-aceite" role="alert">{erros.aceite}</span>
      <button className="botao" type="submit" disabled={enviando}>
        {enviando ? "Enviando" : "Entrar na lista e receber o PDF"}
      </button>
      <span className="erro" id="e-envio" role="alert">{erroEnvio}</span>
    </form>
  );
}
