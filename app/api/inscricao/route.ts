import { gravarInscricao, validar } from "@/lib/inscricoes";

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
  return Response.json({ ok: true, resultado });
}
