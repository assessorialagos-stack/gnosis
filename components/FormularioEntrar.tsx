"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function FormularioEntrar() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mostrar, setMostrar] = useState(false);

  async function entrar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = ev.currentTarget;
    const usuario = (f.elements.namedItem("usuario") as HTMLInputElement).value;
    const senha = (f.elements.namedItem("senha") as HTMLInputElement).value;
    if (!usuario.trim() || !senha) { setErro("Preencha usuário e senha."); return; }

    setEnviando(true);
    setErro("");
    try {
      const r = await fetch("/api/entrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, senha }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.erro || "Não foi possível entrar. Tente de novo.");
      router.replace("/planilha");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível entrar. Tente de novo.");
      setEnviando(false);
    }
  }

  return (
    <form className="entrar-form" onSubmit={entrar} noValidate>
      <label htmlFor="usuario">Usuário</label>
      <input id="usuario" name="usuario" autoComplete="username" autoCapitalize="none" spellCheck={false} required autoFocus />

      <label htmlFor="senha">Senha</label>
      <div className="entrar-senha">
        <input id="senha" name="senha" type={mostrar ? "text" : "password"} autoComplete="current-password" required />
        <button type="button" onClick={() => setMostrar((m) => !m)} aria-pressed={mostrar}>
          {mostrar ? "Ocultar" : "Mostrar"}
        </button>
      </div>

      <p className="entrar-erro" role="alert">{erro}</p>
      <button className="botao" type="submit" disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
