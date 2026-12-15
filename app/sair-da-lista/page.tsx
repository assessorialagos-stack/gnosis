import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { GNOSIS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sair da lista | Editora Gnosis",
};

type Busca = Promise<Record<string, string | string[] | undefined>>;

export default function SairDaLista({ searchParams }: { searchParams: Busca }) {
  return (
    <main className="largura politica">
      <Link href="/"><img className="logo" src="/img/logo-azul.svg" alt="Editora Gnosis" /></Link>
      <h1>Sair da lista</h1>
      <Suspense fallback={<p>Carregando…</p>}>
        <Conteudo searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Conteudo({ searchParams }: { searchParams: Busca }) {
  const { ok, id, a } = await searchParams;
  if (ok) return <p>Pronto. Você saiu da lista e seus dados foram apagados.</p>;
  if (typeof id !== "string" || typeof a !== "string") {
    return (
      <p>
        Este link está incompleto. Use o link no fim do nosso e-mail ou escreva
        para <a href={`mailto:${GNOSIS.EMAIL}`}>{GNOSIS.EMAIL}</a>.
      </p>
    );
  }
  const consulta = new URLSearchParams({ id, a }).toString();
  return (
    <>
      <p>
        Ao confirmar, você deixa de receber os e-mails da Gnosis, inclusive o aviso de lançamento
        de <em>Tempo e Eternidade</em>, e seus dados são apagados.
      </p>
      <form action={`/api/sair-da-lista?${consulta}`} method="post" style={{ marginTop: 28 }}>
        <button className="botao" type="submit">Sair da lista</button>
      </form>
    </>
  );
}
