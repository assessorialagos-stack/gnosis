"use client";

import { useMemo, useState } from "react";
import BotaoExcluir from "@/components/BotaoExcluir";

export type Linha = {
  id: string;
  n: number;
  data: string;
  nome: string;
  email: string;
  whatsapp: string;
  origem: string;
  campanha: string;
};

/** Link de conversa no WhatsApp; números brasileiros sem DDI ganham o 55. */
function linkWhats(numero: string) {
  let d = numero.replace(/\D/g, "");
  if (d.length < 10) return null;
  if (d.length <= 11) d = "55" + d;
  return "https://wa.me/" + d;
}

export default function TabelaInscritos({ linhas }: { linhas: Linha[] }) {
  const [busca, setBusca] = useState("");

  const visiveis = useMemo(() => {
    const t = busca.trim().toLowerCase();
    if (!t) return linhas;
    return linhas.filter((l) =>
      [l.nome, l.email, l.whatsapp, l.origem, l.campanha].some((v) => v.toLowerCase().includes(t)),
    );
  }, [busca, linhas]);

  return (
    <section className="pl-tabela">
      <div className="pl-barra">
        <h2>Lista completa</h2>
        <input
          type="search"
          placeholder="Buscar por nome, e-mail, WhatsApp ou origem"
          aria-label="Buscar inscritos"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <a className="botao" href="/api/inscricoes/csv" download>Baixar planilha (Excel/CSV)</a>
      </div>

      {linhas.length === 0 ? (
        <p className="pl-vazio">Ainda não há inscritos. As inscrições feitas no formulário aparecem aqui.</p>
      ) : (
        <>
          <p className="pl-contagem" role="status">
            {busca ? `${visiveis.length} de ${linhas.length} inscritos` : `${linhas.length} inscritos, do mais recente ao mais antigo`}
          </p>
          <div className="pl-rolagem">
            <table>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Data</th>
                  <th scope="col">Nome</th>
                  <th scope="col">E-mail</th>
                  <th scope="col">WhatsApp</th>
                  <th scope="col">Origem</th>
                  <th scope="col">Campanha</th>
                  <th scope="col">Ação</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((l) => {
                  const wa = l.whatsapp && linkWhats(l.whatsapp);
                  return (
                    <tr key={l.id}>
                      <td className="pl-num">{l.n}</td>
                      <td className="pl-data">{l.data}</td>
                      <td>{l.nome}</td>
                      <td><a href={`mailto:${l.email}`}>{l.email}</a></td>
                      <td>{wa ? <a href={wa} target="_blank" rel="noreferrer">{l.whatsapp}</a> : l.whatsapp || "—"}</td>
                      <td>{l.origem || "—"}</td>
                      <td>{l.campanha || "—"}</td>
                      <td><BotaoExcluir id={l.id} email={l.email} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
