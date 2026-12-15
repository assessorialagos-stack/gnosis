import { COPIA_DE_TESTE } from "@/lib/boas-vindas";
import { removerInscricao } from "@/lib/inscricoes";

// Exclui uma pessoa da lista e apaga os dados dela. Protegida por login no proxy.ts.
export async function POST(request: Request) {
  const corpo = (await request.json().catch(() => null)) as { id?: unknown } | null;
  const id = corpo?.id;
  if (typeof id !== "string" || !/^[0-9a-f]{64}$/.test(id)) {
    return Response.json({ ok: false, erro: "Pedido inválido." }, { status: 400 });
  }
  if (COPIA_DE_TESTE) {
    return Response.json({ ok: false, erro: "Esta é a cópia de teste: ela não altera a lista." }, { status: 403 });
  }
  await removerInscricao(id);
  return Response.json({ ok: true });
}
