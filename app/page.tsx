import type { Metadata } from "next";
import Link from "next/link";
import Cena from "@/components/Cena";
import FormularioLista from "@/components/FormularioLista";
import Previa from "@/components/Previa";
import Rodape from "@/components/Rodape";

export const metadata: Metadata = {
  title: "Lista de espera de Tempo e Eternidade | Editora Gnosis",
  description:
    "Entre na lista de espera de Tempo e Eternidade, de Ananda K. Coomaraswamy, e receba a tradução exclusiva do ensaio A Árvore Invertida em PDF.",
  openGraph: {
    title: "Seja o primeiro a receber Tempo e Eternidade",
    description:
      "Entre na lista de espera e receba em PDF a tradução exclusiva de A Árvore Invertida, de Ananda K. Coomaraswamy.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function Home() {
  return (
    <>
      <Previa>Prévia para aprovação. O formulário ainda não grava inscrições.</Previa>

      <header className="abertura">
        <div className="largura">
          <img className="logo logo-topo" src="/img/logo-branco.svg" alt="Editora Gnosis" />
          <div className="abertura-texto">
            <h1>Seja o primeiro a receber <em>Tempo e Eternidade</em></h1>
            <p>
              Entre na lista de espera do livro de Ananda K. Coomaraswamy e ganhe a tradução exclusiva, em PDF,
              de <em>A Árvore Invertida</em>, ensaio sobre o símbolo que inspira a marca da Gnosis.
            </p>
          </div>
          <Cena />
          <FormularioLista />
        </div>
      </header>

      <div className="faixa">
        <ul className="largura">
          <li>Primeira edição brasileira</li>
          <li>Tradução de Marcos Monteiro</li>
          <li>Lançamento previsto para o início de 2027</li>
        </ul>
      </div>

      <main>
        <section className="brinde">
          <div className="largura dupla">
            <figure>
              <div className="capa capa-simples">
                <b>A Árvore Invertida</b>
                <img src="/img/simbolo-branco.svg" alt="" />
                <small>Ananda K. Coomaraswamy</small>
              </div>
              <figcaption>Ensaio em PDF, com cerca de 30 páginas.</figcaption>
            </figure>
            <div className="texto">
              <h2>Uma árvore com as raízes no céu</h2>
              <p>
                No Katha Upanishad e na Bhagavad Gita, a árvore do mundo aparece de cabeça para baixo: as raízes no
                alto, os galhos voltados para a terra. A mesma imagem está na Cabala e no Purgatório de Dante.
              </p>
              <p>
                Ananda K. Coomaraswamy dedicou um ensaio a esse símbolo, que também inspira a marca da Gnosis. Repare
                no desenho: as folhas estão embaixo.
              </p>
              <p>A tradução é exclusiva para quem entra na lista de espera.</p>
            </div>
          </div>
        </section>

        <section className="livro">
          <div className="largura dupla">
            <div className="texto">
              <h2>O primeiro livro da Gnosis</h2>
              <p>
                Em <em>Tempo e Eternidade</em>, Coomaraswamy percorre as tradições hindu, budista, grega, islâmica e
                cristã atrás de uma mesma intuição: a de que a eternidade é o agora que não passa, e não um tempo sem
                fim.
              </p>
              <dl className="creditos">
                <div><dt>Autor</dt><dd>Ananda K. Coomaraswamy</dd></div>
                <div><dt>Tradução</dt><dd>Marcos Monteiro</dd></div>
                <div><dt>Edição</dt><dd>Alexandre Sugamosto</dd></div>
                <div><dt>Lançamento</dt><dd>Previsto para o início de 2027</dd></div>
              </dl>
            </div>
            <figure>
              <img
                className="capa-real"
                src="/img/capa-frente.webp"
                width={900}
                height={1350}
                alt="Capa de Tempo e Eternidade, de Ananda K. Coomaraswamy: uma montanha refletida na água, sob um céu vermelho"
              />
            </figure>
          </div>
        </section>

        <section className="editora" aria-label="A Editora Gnosis">
          <div className="largura">
            <p className="manifesto">
              Obras fundamentais sobre símbolo, mito e metafísica estão esgotadas, mal traduzidas ou nunca chegaram ao
              português. A Gnosis existe para devolver essas fontes ao leitor brasileiro, com tradução cuidadosa e
              edição que honra o texto.
            </p>
            <p className="equipe">
              A Gnosis conta com a edição especializada do acadêmico e escritor Alexandre Sugamosto, traduções e
              revisões técnicas de Marcos Monteiro e curadoria e consultoria editorial do historiador Wilson A.
              Chagas Jr., além de parcerias internacionais e outras colaborações intelectuais.
            </p>
          </div>
        </section>

        <section className="perguntas">
          <div className="largura">
            <h2>Antes de entrar na lista</h2>
            <div>
              <details open>
                <summary>Quando o livro será lançado?</summary>
                <p>O lançamento está previsto para o início de 2027. Quem está na lista recebe o aviso por e-mail.</p>
              </details>
              <details>
                <summary>Entrar na lista tem algum custo?</summary>
                <p>Não. A inscrição e o PDF são gratuitos, e você não assume compromisso de compra.</p>
              </details>
              <details>
                <summary>Haverá versão digital?</summary>
                <p>
                  Sim. A edição física será vendida em editoragnosis.com.br, e o e-book, na Amazon, para leitura no
                  Kindle.
                </p>
              </details>
              <Link className="botao" href="#lista">Entrar na lista de espera</Link>
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}
