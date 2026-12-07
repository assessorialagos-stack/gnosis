import { cookies } from "next/headers";
import { COOKIE_SESSAO } from "@/lib/sessao";

// Encerra a sessão da planilha e volta para a tela de login.
export async function POST(request: Request) {
  (await cookies()).delete(COOKIE_SESSAO);
  return Response.redirect(new URL("/entrar", request.url), 303);
}
