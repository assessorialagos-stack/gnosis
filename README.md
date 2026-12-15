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

Cada inscrição do formulário vai para `/api/inscricao` e aparece em **`/planilha`**
(abre pela tela de login em `/entrar`, com `PLANILHA_USUARIO` e `PLANILHA_SENHA`; a sessão dura 30 dias).
A planilha mostra o total, as inscrições de hoje e dos últimos 7 dias, quantos deixaram WhatsApp,
os inscritos por origem (UTM) e a lista completa com busca. O botão "Baixar planilha" gera um CSV que abre direto no Excel.
E-mails repetidos não entram duas vezes.

Onde ficam guardadas:
- **No ar (Vercel):** no Vercel Blob privado `gnosis-inscricoes` (região São Paulo), um arquivo por inscrição.
  É usado sempre que a variável `BLOB_READ_WRITE_TOKEN` existe.
- **No computador, sem esse token:** no arquivo `dados/inscricoes.jsonl` (fora do git, são dados pessoais).

## Configuração

Copie `.env.example` para `.env.local` e preencha:

- `NEXT_PUBLIC_FORM_ENDPOINT`: opcional. Sem ele, usa a rota do próprio site. Vazio (`=""`) = modo prévia, nada é enviado.
- `PLANILHA_USUARIO` e `PLANILHA_SENHA`: acesso à planilha.
- `NEXT_PUBLIC_PDF_URL`: opcional. Sem ele, o botão baixa `public/arquivos/a-arvore-invertida-coomaraswamy-gnosis.pdf`.

O link do Instagram fica em `lib/config.ts`.

## E-mail de boas-vindas

Quem se inscreve recebe um e-mail na hora, enviado pela conta do Google Workspace da editora.

- `lib/email-modelo.ts`: HTML do e-mail; imagens em `public/img/email/`
- `lib/boas-vindas.ts`: assunto, versão em texto e envio
- `/planilha`: mostra quem ainda não recebeu, manda teste, envia para os pendentes e exclui inscritos
- `/sair-da-lista`: saída da lista; apaga os dados da pessoa

Variáveis na Vercel: `EMAIL_USUARIO`, `EMAIL_SENHA_APP` e `EMAIL_SEGREDO` (e `EMAIL_REMETENTE`, opcional).
Sem elas, o envio fica desligado e a inscrição continua funcionando.

## Imagens (`public/img/`)

- `capa-frente.webp` e `capa-lombada.webp`: frente e lombada de *Tempo e Eternidade*
  (trocar pelo arquivo em alta resolução quando a editora enviar)
- logos, símbolo, selo e padronagem em SVG

## Antes de publicar

- Tirar o noindex (`robots` em `app/layout.tsx`)
- Preencher `PLANILHA_SENHA` (no `.env.local` e nas variáveis do Vercel)
- Revisar a política de privacidade (o e-mail de contato já está nela)
