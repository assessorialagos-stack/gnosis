"use client";

import { useState } from "react";
import { GNOSIS } from "@/lib/config";

/** Botão do PDF e link do Instagram da página de obrigado. Sem PDF_URL, mostra um aviso de prévia. */
export default function BotaoPdf() {
  const [nota, setNota] = useState("");

  return (
    <>
      <div className="acoes">
        {GNOSIS.PDF_URL ? (
          <a className="botao" id="pdf" href={GNOSIS.PDF_URL} download="A árvore invertida - Coomaraswamy - Gnosis.pdf">Baixar o PDF</a>
        ) : (
          <a
            className="botao"
            id="pdf"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setNota("Prévia: o arquivo entra aqui assim que a tradução for aprovada.");
            }}
          >
            Baixar o PDF
          </a>
        )}
        <a id="insta" href={GNOSIS.INSTAGRAM}>Seguir a Gnosis no Instagram</a>
      </div>
      <p className="nota" id="nota" role="status" hidden={!nota}>{nota}</p>
    </>
  );
}
