import { cookies } from "next/headers";
import { COOKIE_SESSAO, DURACAO_SESSAO, conferirLogin, criarSessao, senhaConfigurada } from "@/lib/sessao";

// Login da planilha: confere usuário e senha e abre a sessão (cookie).
export async function POST(request: Request) {
  if (!senhaConfigurada()) {
    return Response.json({ ok: false, erro: "A senha da planilha ainda não foi configurada." }, { status: 503 });
  }
  let dados: { usuario?: unknown; senha?: unknown };
  try { dados = await request.json(); } catch { dados = {}; }
  const usuario = typeof dados.usuario === "string" ? dados.usuario : "";
  const senha = typeof dados.senha === "string" ? dados.senha : "";

  if (!(await conferirLogin(usuario, senha))) {
    await new Promise((r) => setTimeout(r, 600)); // atrasa tentativas seguidas
    return Response.json({ ok: false, erro: "Usuário ou senha incorretos." }, { status: 401 });
  }

  (await cookies()).set(COOKIE_SESSAO, await criarSessao(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACAO_SESSAO,
  });
  return Response.json({ ok: true });
}
