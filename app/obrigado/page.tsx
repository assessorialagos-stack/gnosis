import type { Metadata } from "next";
import Link from "next/link";
import BotaoPdf from "@/components/BotaoPdf";
import Previa from "@/components/Previa";

export const metadata: Metadata = {
  title: "Inscrição confirmada | Editora Gnosis",
};

export default function Obrigado() {
  return (
    <div className="obrigado">
      <Previa>Prévia para aprovação. Nenhum dado foi gravado.</Previa>
      <main className="abertura">
        <img className="arvore" src="/img/simbolo-branco.svg" alt="" />
        <div className="largura">
          <Link href="/"><img className="logo" src="/img/logo-branco.svg" alt="Editora Gnosis" /></Link>
          <div className="abertura-texto">
            <h1>Você está na lista</h1>
            <p>
              Obrigado por acompanhar o começo da Gnosis. Seu exemplar de <em>A Árvore Invertida</em> já pode ser
              lido, e uma cópia também vai para o seu <span style={{ whiteSpace: "nowrap" }}>e-mail</span>.
            </p>
            <BotaoPdf />
            <p>
              Quando <em>Tempo e Eternidade</em> estiver pronto, avisaremos você
              por <span style={{ whiteSpace: "nowrap" }}>e-mail</span>. O lançamento está previsto para o início de
              2027.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
