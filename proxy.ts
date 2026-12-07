import { NextResponse, type NextRequest } from "next/server";

// A planilha de inscritos e o download do CSV pedem usuário e senha (PLANILHA_USUARIO e PLANILHA_SENHA no .env.local).
export function proxy(request: NextRequest) {
  const usuario = process.env.PLANILHA_USUARIO || "gnosis";
  const senha = process.env.PLANILHA_SENHA;
  if (!senha) {
    return new NextResponse("Defina PLANILHA_SENHA no .env.local para abrir a planilha.", { status: 503 });
  }

  const auth = request.headers.get("authorization") ?? "";
  if (auth.startsWith("Basic ")) {
    try {
      const [u, ...resto] = atob(auth.slice(6)).split(":");
      if (u === usuario && resto.join(":") === senha) return NextResponse.next();
    } catch { /* cabeçalho malformado */ }
  }

  return new NextResponse("Acesso restrito.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Planilha Gnosis", charset="UTF-8"' },
  });
}

export const config = {
  matcher: ["/planilha/:path*", "/api/inscricoes/:path*"],
};
