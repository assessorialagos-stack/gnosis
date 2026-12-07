import "server-only";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

// As inscrições ficam num arquivo JSON Lines (uma inscrição por linha), fora da pasta pública.
// Atenção: na Vercel o disco não é permanente. Para produção, troque estas duas funções
// por um banco ou pelo Google Sheets (veja o README).
const ARQUIVO = path.join(process.cwd(), "dados", "inscricoes.jsonl");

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
export async function gravarInscricao(nova: Inscricao): Promise<"nova" | "repetida"> {
  const lista = await lerInscricoes();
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
