// Sessão da planilha: um cookie assinado (HMAC) com a data de validade.
// Usa só Web Crypto, para funcionar tanto no proxy.ts quanto nas rotas.
// Trocar PLANILHA_SENHA derruba todas as sessões abertas.

export const COOKIE_SESSAO = "gnosis_planilha";
export const DURACAO_SESSAO = 30 * 24 * 60 * 60; // 30 dias, em segundos

const texto = new TextEncoder();

function credenciais() {
  return { usuario: process.env.PLANILHA_USUARIO || "gnosis", senha: process.env.PLANILHA_SENHA || "" };
}

async function assinar(valor: string) {
  const { usuario, senha } = credenciais();
  const chave = await crypto.subtle.importKey(
    "raw", texto.encode("planilha:" + usuario + ":" + senha), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", chave, texto.encode(valor)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Compara sem vazar pelo tempo de resposta quantos caracteres batem. */
async function iguais(a: string, b: string) {
  const [x, y] = await Promise.all([assinar("cmp:" + a), assinar("cmp:" + b)]);
  let dif = 0;
  for (let i = 0; i < x.length; i++) dif |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return dif === 0;
}

export function senhaConfigurada() {
  return !!credenciais().senha;
}

export async function conferirLogin(usuario: string, senha: string) {
  const c = credenciais();
  if (!c.senha) return false;
  const [u, s] = await Promise.all([iguais(usuario.trim().toLowerCase(), c.usuario.toLowerCase()), iguais(senha, c.senha)]);
  return u && s;
}

export async function criarSessao() {
  const validade = String(Math.floor(Date.now() / 1000) + DURACAO_SESSAO);
  return validade + "." + (await assinar(validade));
}

export async function sessaoValida(token: string | undefined) {
  if (!token || !senhaConfigurada()) return false;
  const [validade, sig] = token.split(".");
  if (!validade || !sig || Number(validade) < Date.now() / 1000) return false;
  return iguais(sig, await assinar(validade));
}
