import type { Metadata } from "next";
import FormularioEntrar from "@/components/FormularioEntrar";
import "./entrar.css";

export const metadata: Metadata = {
  title: "Entrar | Planilha de inscritos | Editora Gnosis",
};

export default function Entrar() {
  return (
    <main className="entrar">
      <div className="entrar-cartao">
        <img className="entrar-logo" src="/img/logo-azul.svg" alt="Editora Gnosis" />
        <h1>Planilha de inscritos</h1>
        <p>Entre para ver a lista de espera de <em>Tempo e Eternidade</em>.</p>
        <FormularioEntrar />
      </div>
    </main>
  );
}
