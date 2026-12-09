// Configuração da página (antigo config.js). Os valores vêm do .env.local (veja .env.example).
// Por padrão, as inscrições vão para a rota do próprio site (/api/inscricao) e aparecem em /planilha.
// Para mandar a outro serviço, defina NEXT_PUBLIC_FORM_ENDPOINT. Se ele ficar vazio de propósito
// (NEXT_PUBLIC_FORM_ENDPOINT=""), a página roda como PRÉVIA e não envia nada.
export const GNOSIS = {
  /** URL que recebe a inscrição (POST em JSON) */
  FORM_ENDPOINT: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/inscricao",
  /** Link do PDF do brinde, ex.: "/arquivos/a-arvore-invertida.pdf" */
  PDF_URL: process.env.NEXT_PUBLIC_PDF_URL ?? "",
  INSTAGRAM: "https://www.instagram.com/editora.gnosis/",
  EMAIL: "contato@editoragnosis.com.br",
};

export const EM_PREVIA = !GNOSIS.FORM_ENDPOINT;
