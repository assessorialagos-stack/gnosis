import { COPIA_DE_TESTE, emailConfigurado, enviarBoasVindas, enviarTeste } from "@/lib/boas-vindas";
import { idDoEmail, idsEnviados, lerInscricoes } from "@/lib/inscricoes";

// Protegida por login no proxy.ts. Corpo { teste: "email" } manda um teste;
// corpo { pendentes: true } manda para quem está na lista e ainda não recebeu, em lotes.
export const maxDuration = 60;
const LOTE = 15;

export async function POST(request: Request) {
  const corpo = (await request.json().catch(() => null)) as { teste?: unknown; pendentes?: unknown } | null;
  if (!corpo) return Response.json({ ok: false, erro: "Pedido inválido." }, { status: 400 });
  if (!emailConfigurado()) return Response.json({ ok: false, erro: "O envio ainda não foi configurado." }, { status: 503 });

  try {
    if (typeof corpo.teste === "string") {
      const email = corpo.teste.trim().toLowerCase();
      if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
        return Response.json({ ok: false, erro: "Confira o e-mail do teste." }, { status: 422 });
      }
      await enviarTeste(email);
      return Response.json({ ok: true });
    }
    if (corpo.pendentes !== true) return Response.json({ ok: false, erro: "Pedido inválido." }, { status: 400 });

    if (COPIA_DE_TESTE) {
      return Response.json({ ok: false, erro: "Esta é a cópia de teste: ela não envia para os inscritos." }, { status: 403 });
    }

    const [lista, enviados] = await Promise.all([lerInscricoes(), idsEnviados()]);
    const pendentes = lista
      .filter((i) => !enviados.has(idDoEmail(i.email)))
      .sort((a, b) => a.recebido_em.localeCompare(b.recebido_em));
    let feitos = 0;
    let falhas = 0;
    for (const i of pendentes.slice(0, LOTE)) {
      try {
        await enviarBoasVindas(i);
        feitos++;
      } catch (erro) {
        console.error("Falha no envio:", erro instanceof Error ? erro.message : "erro desconhecido");
        if (++falhas >= 3) break; // problema geral (senha, limite do dia): não insiste
      }
    }
    return Response.json({ ok: true, feitos, falhas, restam: pendentes.length - feitos });
  } catch (erro) {
    console.error("Falha no envio:", erro instanceof Error ? erro.message : "erro desconhecido");
    return Response.json({ ok: false, erro: "O Gmail recusou o envio. Confira a conta e a senha de app." }, { status: 502 });
  }
}
