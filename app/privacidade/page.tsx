import type { Metadata } from "next";
import Link from "next/link";
import { GNOSIS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Política de privacidade | Editora Gnosis",
};

export default function Privacidade() {
  return (
    <>
      <main className="largura politica">
        <Link href="/"><img className="logo" src="/img/logo-azul.svg" alt="Editora Gnosis" /></Link>
        <h1>Política de privacidade</h1>
        <p>Esta página explica o que a Editora Gnosis faz com os dados enviados na lista de espera.</p>
        <h2>O que coletamos</h2>
        <p>
          Nome, e-mail e, se você quiser informar, WhatsApp. Também registramos a data do seu aceite e a origem da
          visita, quando ela vem indicada no link.
        </p>
        <h2>Para que usamos</h2>
        <p>
          Para enviar o PDF de <em>A Árvore Invertida</em> e avisar sobre o lançamento de <em>Tempo e Eternidade</em> e
          as novidades da editora. A base legal é o seu consentimento.
        </p>
        <h2>Seus direitos</h2>
        <p>
          Você pode pedir acesso, correção ou exclusão dos seus dados e sair da lista a qualquer momento. Para sair da
          lista, use o link no fim dos nossos e-mails. Para os demais pedidos, escreva
          para <a href={`mailto:${GNOSIS.EMAIL}`}>{GNOSIS.EMAIL}</a>.
        </p>
      </main>
    </>
  );
}
