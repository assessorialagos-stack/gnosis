import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_SESSAO, sessaoValida } from "@/lib/sessao";

// A planilha e o download do CSV só abrem com a sessão do login (/entrar).
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const logado = await sessaoValida(request.cookies.get(COOKIE_SESSAO)?.value);

  // quem já entrou não precisa ver a tela de login de novo
  if (pathname === "/entrar") {
    return logado ? NextResponse.redirect(new URL("/planilha", request.url)) : NextResponse.next();
  }
  if (logado) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ ok: false, erro: "Faça login para continuar." }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/entrar", request.url));
}

export const config = {
  matcher: ["/entrar", "/planilha/:path*", "/api/inscricoes/:path*"],
};
