import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import nodemailer, { type Transporter } from "nodemailer";
import { GNOSIS } from "@/lib/config";
import { MODELO_HTML } from "@/lib/email-modelo";
import { idDoEmail, liberarEnvio, reservarEnvio, type Inscricao } from "@/lib/inscricoes";

// E-mail de boas-vindas, enviado pela conta do Google Workspace da editora.
// Sem EMAIL_USUARIO, EMAIL_SENHA_APP e EMAIL_SEGREDO, nada é enviado e o site funciona normalmente.
const SITE = "https://www.editoragnosis.com.br";
// Cópia de teste da Vercel (ramificações): só manda e-mails de teste, nunca para os inscritos.
export const COPIA_DE_TESTE = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
// As imagens só existem no site depois da publicação; até lá, o teste usa as do GitHub.
const IMAGENS_DE_TESTE = `https://raw.githubusercontent.com/assessorialagos-stack/gnosis/${process.env.VERCEL_GIT_COMMIT_REF || "main"}/public/img/email`;
const ASSUNTO = "Você está na lista da Gnosis: seu PDF chegou";

const config = () => ({
  usuario: process.env.EMAIL_USUARIO || "",
  // o Google mostra a senha de app em blocos de 4 letras; os espaços não fazem parte dela
  senha: (process.env.EMAIL_SENHA_APP || "").replace(/\s/g, ""),
  remetente: process.env.EMAIL_REMETENTE || process.env.EMAIL_USUARIO || "",
  segredo: process.env.EMAIL_SEGREDO || "",
  servidor: process.env.EMAIL_SERVIDOR || "smtp.gmail.com",
  porta: Number(process.env.EMAIL_PORTA || 465),
});

export function emailConfigurado() {
  const c = config();
  return !!(c.usuario && c.senha && c.segredo);
}

let conexao: Transporter | undefined;
function transporte() {
  const c = config();
  return (conexao ??= nodemailer.createTransport({
    host: c.servidor,
    port: c.porta,
    secure: c.porta === 465,
    requireTLS: c.porta !== 465,
    auth: { user: c.usuario, pass: c.senha },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000,
  }));
}

const assinar = (id: string) => createHmac("sha256", config().segredo).update("sair:" + id).digest("hex");

/** Confere se o link de saída foi mesmo gerado por nós. */
export function linkValido(id: string, assinatura: string) {
  if (!config().segredo || !/^[0-9a-f]{64}$/.test(id) || !/^[0-9a-f]{64}$/.test(assinatura)) return false;
  return timingSafeEqual(Buffer.from(assinar(id)), Buffer.from(assinatura));
}

/** Primeiro nome, só com letras: impede que alguém use o campo Nome para mandar links ou códigos por nós. */
export function primeiroNome(nome: string) {
  const p = nome.trim().split(/\s+/)[0] ?? "";
  if (!/^\p{L}[\p{L}\p{M}'’-]{1,24}$/u.test(p)) return "";
  const tudoIgual = p === p.toLocaleLowerCase("pt-BR") || p === p.toLocaleUpperCase("pt-BR");
  return tudoIgual ? p[0].toLocaleUpperCase("pt-BR") + p.slice(1).toLocaleLowerCase("pt-BR") : p;
}

function montar(nome: string, email: string) {
  const n = primeiroNome(nome);
  const saudacao = n ? `Olá, ${n}.` : "Olá.";
  const pdf = new URL(GNOSIS.PDF_URL, SITE).href;
  const id = idDoEmail(email);
  const consulta = `?id=${id}&a=${assinar(id)}`;
  const sair = `${SITE}/sair-da-lista${consulta}`;
  const modelo = COPIA_DE_TESTE ? MODELO_HTML.replaceAll(`${SITE}/img/email`, IMAGENS_DE_TESTE) : MODELO_HTML;
  const html = modelo.replaceAll("{{saudacao}}", () => saudacao.replace(/'/g, "&#39;"))
    .replaceAll("{{link_pdf}}", () => pdf)
    .replaceAll("{{link_descadastro}}", () => sair.replace("&", "&amp;"));
  const text = `${saudacao} Você está na lista da Gnosis.

A partir de agora, você recebe por e-mail as novidades e os próximos lançamentos da Editora Gnosis. O PDF de A Árvore Invertida já é seu:
${pdf}

PRÓXIMO LANÇAMENTO: TEMPO E ETERNIDADE
O primeiro livro da Gnosis, de Ananda K. Coomaraswamy, tem lançamento previsto para o início de 2027. Avisaremos você quando o livro estiver pronto.

Até breve,
Editora Gnosis
${GNOSIS.INSTAGRAM}

Você recebeu este e-mail porque se inscreveu na lista de espera em editoragnosis.com.br.
Sair da lista: ${sair}`;
  return { html, text, sairUmClique: `${SITE}/api/sair-da-lista${consulta}` };
}

async function enviar(nome: string, email: string) {
  const { html, text, sairUmClique } = montar(nome, email);
  await transporte().sendMail({
    from: { name: "Editora Gnosis", address: config().remetente },
    replyTo: process.env.EMAIL_RESPOSTA || config().remetente,
    to: { name: "", address: email },
    subject: ASSUNTO,
    html,
    text,
    headers: {
      "List-Unsubscribe": `<${sairUmClique}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  });
}

/** Envia o e-mail uma única vez por pessoa. */
export async function enviarBoasVindas(i: Pick<Inscricao, "nome" | "email">): Promise<"enviado" | "repetido" | "desligado"> {
  if (COPIA_DE_TESTE || !emailConfigurado()) return "desligado";
  if (!(await reservarEnvio(i.email))) return "repetido";
  try {
    await enviar(i.nome, i.email);
    return "enviado";
  } catch (erro) {
    await liberarEnvio(i.email).catch(() => {});
    throw erro;
  }
}

/** Envio de teste: não mexe na lista nem marca ninguém como enviado. */
export const enviarTeste = (email: string) => enviar("Teste", email);
