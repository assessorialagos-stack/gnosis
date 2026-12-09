import Link from "next/link";
import { GNOSIS } from "@/lib/config";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="largura">
        <img className="logo" src="/img/logo-branco.svg" alt="Editora Gnosis" />
        <nav aria-label="Rodapé">
          <a href={`mailto:${GNOSIS.EMAIL}`}>{GNOSIS.EMAIL}</a>
          <a href={GNOSIS.INSTAGRAM}>Instagram</a>
          <Link href="/privacidade">Política de privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
