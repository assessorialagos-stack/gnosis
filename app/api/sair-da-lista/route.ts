import { linkValido } from "@/lib/boas-vindas";
import { removerInscricao } from "@/lib/inscricoes";

// Saída da lista. Só por POST: alguns antivírus abrem os links do e-mail sozinhos,
// e isso não pode descadastrar ninguém. O botão "Cancelar inscrição" do Gmail também cai aqui.
export async function POST(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") ?? "";
  if (!linkValido(id, url.searchParams.get("a") ?? "")) {
    return Response.json({ ok: false, erro: "Link inválido." }, { status: 400 });
  }
  await removerInscricao(id);
  const umClique = (await request.text()).includes("List-Unsubscribe=One-Click");
  if (umClique) return Response.json({ ok: true });
  return Response.redirect(new URL("/sair-da-lista?ok=1", request.url), 303);
}
