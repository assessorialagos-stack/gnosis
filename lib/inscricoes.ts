import "server-only";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

import { createHash } from "node:crypto";
import { get, head, list, put } from "@vercel/blob";

// Onde as inscrições ficam guardadas:
// - No ar (Vercel): no Vercel Blob privado, um arquivo por inscrição, nomeado pelo e-mail.
//   É usado sempre que existe BLOB_READ_WRITE_TOKEN (a Vercel cria essa variável ao ligar o Blob).
// - No computador, sem o token: no arquivo dados/inscricoes.jsonl (uma inscrição por linha).
const ARQUIVO = path.join(process.cwd(), "dados", "inscricoes.jsonl");
const NO_BLOB = !!process.env.BLOB_READ_WRITE_TOKEN;
const PASTA_BLOB = "inscricoes/";
const caminhoBlob = (email: string) => PASTA_BLOB + createHash("sha256").update(email).digest("hex") + ".json";

export const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type Utm = (typeof UTMS)[number];

export type Inscricao = {
  recebido_em: string;
  nome: string;
  email: string;
  whatsapp: string;
  aceite_em: string;
} & Partial<Record<Utm, string>>;

export async function lerInscricoes(): Promise<Inscricao[]> {
  return NO_BLOB ? lerDoBlob() : lerDoArquivo();
}

export async function gravarInscricao(nova: Inscricao): Promise<"nova" | "repetida"> {
  return NO_BLOB ? gravarNoBlob(nova) : gravarNoArquivo(nova);
}

async function lerDoBlob(): Promise<Inscricao[]> {
  const caminhos: string[] = [];
  let cursor: string | undefined;
  do {
    const pagina = await list({ prefix: PASTA_BLOB, cursor, limit: 1000 });
    caminhos.push(...pagina.blobs.map((b) => b.pathname));
    cursor = pagina.hasMore ? pagina.cursor : undefined;
  } while (cursor);

  // baixa em lotes de 25 para não abrir conexões demais de uma vez
  const lista: Inscricao[] = [];
  for (let i = 0; i < caminhos.length; i += 25) {
    const lote = await Promise.all(
      caminhos.slice(i, i + 25).map(async (p) => {
        const r = await get(p, { access: "private", useCache: false });
        if (!r || r.statusCode !== 200) return null;
        try { return JSON.parse(await new Response(r.stream).text()) as Inscricao; } catch { return null; }
      }),
    );
    for (const item of lote) if (item) lista.push(item);
  }
  return lista;
}

/** Um e-mail que já está na lista não entra de novo (o arquivo tem o nome do e-mail e não é sobrescrito). */
async function gravarNoBlob(nova: Inscricao): Promise<"nova" | "repetida"> {
  const caminho = caminhoBlob(nova.email);
  try {
    await put(caminho, JSON.stringify(nova), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "application/json",
    });
    return "nova";
  } catch (erro) {
    const existe = await head(caminho).then(() => true, () => false);
    if (existe) return "repetida";
    throw erro;
  }
}

async function lerDoArquivo(): Promise<Inscricao[]> {
  let texto: string;
  try {
    texto = await readFile(ARQUIVO, "utf8");
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
  const lista: Inscricao[] = [];
  for (const linha of texto.split("\n")) {
    if (!linha.trim()) continue;
    try { lista.push(JSON.parse(linha)); } catch { /* linha corrompida: ignora */ }
  }
  return lista;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const corta = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Valida os dados do formulário. Devolve a inscrição pronta ou a mensagem de erro. */
export function validar(dados: Record<string, unknown>): Inscricao | string {
  const nome = corta(dados.nome, 200);
  const email = corta(dados.email, 254).toLowerCase();
  if (!nome) return "Nome obrigatório.";
  if (!EMAIL.test(email)) return "E-mail inválido.";
  if (dados.aceite !== true) return "Aceite obrigatório.";
  const agora = new Date().toISOString();
  const aceite = corta(dados.aceite_em, 40);
  const inscricao: Inscricao = {
    recebido_em: agora,
    nome,
    email,
    whatsapp: corta(dados.whatsapp, 40),
    aceite_em: aceite && !isNaN(Date.parse(aceite)) ? aceite : agora,
  };
  for (const u of UTMS) {
    const v = corta(dados[u], 200);
    if (v) inscricao[u] = v;
  }
  return inscricao;
}

/** Grava a inscrição. Um e-mail que já está na lista não entra de novo. */
async function gravarNoArquivo(nova: Inscricao): Promise<"nova" | "repetida"> {
  const lista = await lerDoArquivo();
  if (lista.some((i) => i.email === nova.email)) return "repetida";
  await mkdir(path.dirname(ARQUIVO), { recursive: true });
  await appendFile(ARQUIVO, JSON.stringify(nova) + "\n", "utf8");
  return "nova";
}

const FUSO = "America/Sao_Paulo";
export function formataData(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO, dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
}
/** Dia no fuso de Brasília, no formato AAAA-MM-DD, para comparar datas. */
export function diaBrasilia(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(d);
}

/** Gera o CSV no formato que o Excel em português abre direto (separador ";" e UTF-8 com BOM). */
export function paraCsv(lista: Inscricao[]) {
  const colunas: [string, (i: Inscricao) => string][] = [
    ["Data da inscrição", (i) => formataData(i.recebido_em)],
    ["Nome", (i) => i.nome],
    ["E-mail", (i) => i.email],
    ["WhatsApp", (i) => i.whatsapp],
    ["Aceite em", (i) => formataData(i.aceite_em)],
    ...UTMS.map((u) => [u, (i: Inscricao) => i[u] ?? ""] as [string, (i: Inscricao) => string]),
  ];
  // aspas em tudo; um "=", "+", "-" ou "@" no começo vira texto, para o Excel não executar fórmula
  const celula = (v: string) => '"' + (/^[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""') + '"';
  const linhas = [colunas.map(([t]) => celula(t)).join(";")];
  for (const i of lista) linhas.push(colunas.map(([, f]) => celula(f(i))).join(";"));
  return "﻿" + linhas.join("\r\n") + "\r\n";
}
