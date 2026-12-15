import { after } from "next/server";
import { enviarBoasVindas } from "@/lib/boas-vindas";
import { gravarInscricao, validar } from "@/lib/inscricoes";

// o envio do e-mail roda depois da resposta; dá tempo para o servidor do Gmail responder
export const maxDuration = 60;

// Recebe a inscrição do formulário da lista de espera (POST em JSON).
export async function POST(request: Request) {
  let dados: unknown;
  try {
    dados = await request.json();
  } catch {
    return Response.json({ ok: false, erro: "JSON inválido." }, { status: 400 });
  }
  if (!dados || typeof dados !== "object") {
    return Response.json({ ok: false, erro: "Dados inválidos." }, { status: 400 });
  }

  const inscricao = validar(dados as Record<string, unknown>);
  if (typeof inscricao === "string") {
    return Response.json({ ok: false, erro: inscricao }, { status: 422 });
  }

  const resultado = await gravarInscricao(inscricao);
  // O e-mail sai depois da resposta: se o envio falhar, a inscrição continua valendo
  // e a pessoa aparece como pendente em /planilha.
  if (resultado === "nova") {
    after(async () => {
      try {
        await enviarBoasVindas(inscricao);
      } catch (erro) {
        console.error("E-mail de boas-vindas não enviado:", erro instanceof Error ? erro.message : "erro desconhecido");
      }
    });
  }
  return Response.json({ ok: true, resultado });
}
