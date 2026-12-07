# Editora Gnosis: lista de espera

Página da lista de espera de *Tempo e Eternidade*, em Next.js (App Router + TypeScript).
Migrada da versão em HTML puro (`../gnosis-lista-espera-html`), mantendo o mesmo design.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run lint
```

## Páginas (`app/`)

- `page.tsx`: página principal (lista de espera)
- `obrigado/page.tsx`: página depois da inscrição
- `privacidade/page.tsx`: política de privacidade (texto provisório)
- `layout.tsx`: fontes (EB Garamond nos textos, Urbanist na marca e nos botões) e metadados gerais
- `globals.css`: todo o estilo (antigos `estilo.css` + `abertura.css`)
- `icon.svg`: favicon (selo)

## Componentes (`components/`)

- `Cena.tsx`: árvore animada + livro 3D que acompanha o mouse (antigo `abertura.js`)
- `arvore-paths.ts`: desenho da árvore (os traços do SVG)
- `FormularioLista.tsx`: valida o formulário e envia POST em JSON com
  nome, email, whatsapp, aceite, aceite_em e os `utm_*` da URL (antigo `lista.js`)
- `BotaoPdf.tsx`: botão do PDF na página de obrigado
- `Previa.tsx`: faixa "Prévia para aprovação"
- `Rodape.tsx`: rodapé

## Planilha de inscritos

Cada inscrição do formulário vai para `/api/inscricao`, é gravada em `dados/inscricoes.jsonl`
e aparece em **`/planilha`** (protegida por usuário e senha, definidos no `.env.local`).
A planilha mostra o total, as inscrições de hoje e dos últimos 7 dias, quantos deixaram WhatsApp,
os inscritos por origem (UTM) e a lista completa com busca. O botão "Baixar planilha" gera um CSV que abre direto no Excel.
E-mails repetidos não entram duas vezes.

**Atenção para produção:** na Vercel o disco não é permanente, então o arquivo `dados/` se perde.
Antes de publicar lá, troque `lerInscricoes` e `gravarInscricao` em `lib/inscricoes.ts`
por um banco (ex.: Vercel Postgres/Supabase) ou pelo Google Sheets. Num servidor próprio (VPS), funciona como está.
A pasta `dados/` não vai para o git (dados pessoais).

## Configuração

Copie `.env.example` para `.env.local` e preencha:

- `NEXT_PUBLIC_FORM_ENDPOINT`: opcional. Sem ele, usa a rota do próprio site. Vazio (`=""`) = modo prévia, nada é enviado.
- `PLANILHA_USUARIO` e `PLANILHA_SENHA`: acesso à planilha.
- `NEXT_PUBLIC_PDF_URL`: link do PDF do brinde (ex.: coloque o arquivo em `public/arquivos/` e use `/arquivos/a-arvore-invertida.pdf`).

O link do Instagram fica em `lib/config.ts`.

## Imagens (`public/img/`)

- `capa-frente.webp` e `capa-lombada.webp`: frente e lombada de *Tempo e Eternidade*
  (trocar pelo arquivo em alta resolução quando a editora enviar)
- logos, símbolo, selo e padronagem em SVG

## Antes de publicar

- Tirar o noindex (`robots` em `app/layout.tsx`)
- Definir onde as inscrições ficam guardadas em produção (veja "Planilha de inscritos")
- Preencher `NEXT_PUBLIC_PDF_URL` e `PLANILHA_SENHA` (no `.env.local` e nas variáveis do Vercel)
- Completar a política de privacidade com os dados da editora
