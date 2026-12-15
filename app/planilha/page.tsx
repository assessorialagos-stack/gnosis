import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import TabelaInscritos, { type Linha } from "@/components/TabelaInscritos";
import PainelEmail from "@/components/PainelEmail";
import { COPIA_DE_TESTE, emailConfigurado } from "@/lib/boas-vindas";
import { diaBrasilia, formataData, idDoEmail, idsEnviados, lerInscricoes } from "@/lib/inscricoes";
import "./planilha.css";

export const metadata: Metadata = {
  title: "Planilha de inscritos | Editora Gnosis",
};

export default function Planilha() {
  return (
    <div className="planilha">
      <header className="pl-topo">
        <div className="pl-largura">
          <img className="logo" src="/img/logo-branco.svg" alt="Editora Gnosis" />
          <div>
            <h1>Inscritos na lista de espera</h1>
            <p>Lançamento de <em>Tempo e Eternidade</em></p>
          </div>
          <form className="pl-sair" action="/api/sair" method="post">
            <button type="submit">Sair</button>
          </form>
        </div>
      </header>
      <main className="pl-largura">
        <Suspense fallback={<p className="pl-carregando">Carregando inscritos…</p>}>
          <Conteudo />
        </Suspense>
      </main>
    </div>
  );
}

async function Conteudo() {
  await connection(); // lê o arquivo a cada visita, nunca no build
  const lista = (await lerInscricoes()).sort((a, b) => b.recebido_em.localeCompare(a.recebido_em));

  const enviados = await idsEnviados();
  const pendentes = lista.filter((i) => !enviados.has(idDoEmail(i.email))).length;

  const agora = new Date();
  const hoje = diaBrasilia(agora);
  const seteDias = agora.getTime() - 7 * 24 * 60 * 60 * 1000;
  const comWhats = lista.filter((i) => i.whatsapp).length;

  const origens = new Map<string, number>();
  for (const i of lista) {
    const o = i.utm_source ? i.utm_source + (i.utm_medium ? " / " + i.utm_medium : "") : "Direto ou sem UTM";
    origens.set(o, (origens.get(o) ?? 0) + 1);
  }
  const porOrigem = [...origens].sort((a, b) => b[1] - a[1]);

  const linhas: Linha[] = lista.map((i, n) => ({
    id: idDoEmail(i.email),
    n: lista.length - n,
    data: formataData(i.recebido_em),
    nome: i.nome,
    email: i.email,
    whatsapp: i.whatsapp,
    origem: [i.utm_source, i.utm_medium].filter(Boolean).join(" / "),
    campanha: [i.utm_campaign, i.utm_content].filter(Boolean).join(" / "),
  }));

  const pct = (v: number) => (lista.length ? Math.round((v / lista.length) * 100) + "%" : "0%");

  return (
    <>
      <section className="pl-numeros" aria-label="Resumo">
        <div><span>Total de inscritos</span><b>{lista.length}</b></div>
        <div><span>Hoje</span><b>{lista.filter((i) => diaBrasilia(new Date(i.recebido_em)) === hoje).length}</b></div>
        <div><span>Últimos 7 dias</span><b>{lista.filter((i) => Date.parse(i.recebido_em) >= seteDias).length}</b></div>
        <div><span>Com WhatsApp</span><b>{comWhats}</b><small>{pct(comWhats)} da lista</small></div>
      </section>

      <PainelEmail copiaDeTeste={COPIA_DE_TESTE} ligado={emailConfigurado()} pendentes={pendentes} recebidos={lista.length - pendentes} />

      {porOrigem.length > 0 && (
        <section className="pl-origens">
          <h2>Inscritos por origem</h2>
          <table>
            <thead><tr><th scope="col">Origem (utm_source / utm_medium)</th><th scope="col">Inscritos</th><th scope="col">%</th></tr></thead>
            <tbody>
              {porOrigem.map(([o, q]) => (
                <tr key={o}><td>{o}</td><td>{q}</td><td>{pct(q)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <TabelaInscritos linhas={linhas} />
    </>
  );
}
