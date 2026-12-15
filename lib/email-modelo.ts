// HTML do e-mail de boas-vindas. Campos trocados no envio: {{saudacao}}, {{link_pdf}} e {{link_descadastro}}.
// As imagens ficam em public/img/email/.
export const MODELO_HTML = `<!DOCTYPE html>
<html lang="pt-BR" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>Você está na lista da Gnosis</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><style>*{font-family:Georgia,serif !important}</style><![endif]-->
<!--[if !mso]><!-->
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Urbanist:wght@500;700&display=swap" rel="stylesheet">
<!--<![endif]-->
<style>
:root{color-scheme:light only}
body{margin:0;padding:0;width:100%;background:#ffffff;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}
img{border:0;display:block;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic}
a:focus-visible{outline:2px solid #13293d;outline-offset:2px}
@media (max-width:620px){
  .lado{padding-left:14px !important;padding-right:14px !important}
  .h1{font-size:35px !important;line-height:39px !important}
  .h2{font-size:28px !important;line-height:33px !important}
  .col{display:block !important;width:100% !important;padding-left:0 !important}
  .capa{padding-bottom:26px !important}
  .botao a{display:block !important}
  .botao{width:100% !important}
  .topo{width:100% !important}
}
</style>
</head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#ffffff;">Novidades e próximos lançamentos da editora chegam por aqui. Seu PDF já está disponível.&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff">
<tr><td align="center" style="padding:0;">
<!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#ffffff;" bgcolor="#ffffff">

<!-- Marca -->
<tr><td align="center" style="padding:28px 24px 14px;">
<a href="https://www.editoragnosis.com.br/" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/logo-azul.png" width="160" alt="Editora Gnosis" style="width:160px;height:auto;color:#005095;font-family:Georgia,serif;font-size:20px;"></a>
</td></tr>

<!-- Ilustração -->
<tr><td align="center" style="padding:0;font-size:0;line-height:0;">
<img src="https://www.editoragnosis.com.br/img/email/arvore-azul.jpg" class="topo" width="480" alt="Gravura de uma árvore de cabeça para baixo, com as raízes no céu e a copa voltada para a terra" style="width:480px;max-width:100%;height:auto;margin:0 auto;color:#005095;font-family:Georgia,serif;font-size:16px;line-height:22px;">
</td></tr>

<!-- Entrega -->
<tr><td class="lado" align="center" style="padding:20px 64px 50px;">
<h1 class="h1" style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:43px;line-height:47px;color:#005095;">Você está na lista da&nbsp;Gnosis</h1>
<p style="margin:20px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:29px;color:#13293d;">{{saudacao}} A partir de agora, você recebe por <span style="white-space:nowrap;">e-mail</span> as novidades e os próximos lançamentos da Editora Gnosis. O PDF de <em>A&nbsp;Árvore Invertida</em> já é seu.</p>
<table role="presentation" class="botao" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:28px auto 0;"><tr><td align="center" bgcolor="#e30613" style="background:#e30613;border-radius:3px;">
<a href="{{link_pdf}}" style="display:inline-block;padding:16px 38px;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:18px;line-height:22px;color:#ffffff;text-decoration:none;border-radius:3px;">Baixar o PDF</a>
</td></tr></table>
</td></tr>

<!-- A editora -->
<tr><td class="lado" style="padding:0 64px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:1px;border-top:1px solid #c9d7e4;">&nbsp;</td></tr></table></td></tr>
<tr><td class="lado" style="padding:44px 64px 46px;">
<h2 class="h2" style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:32px;line-height:37px;color:#13293d;">Livros sobre símbolo, mito e&nbsp;metafísica</h2>
<p style="margin:16px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:29px;color:#13293d;">Obras fundamentais sobre esses temas estão esgotadas, mal traduzidas ou nunca chegaram ao português. A Gnosis existe para devolver essas fontes ao leitor brasileiro, com tradução cuidadosa e edição que honra o texto.</p>
<p style="margin:16px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:29px;color:#13293d;">A Gnosis conta com a edição especializada do acadêmico e escritor Alexandre Sugamosto, traduções e revisões técnicas de Marcos Monteiro e curadoria e consultoria editorial do historiador Wilson A. Chagas&nbsp;Jr.</p>
</td></tr>

<!-- O livro -->
<tr><td class="lado" style="padding:0 64px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:1px;border-top:1px solid #c9d7e4;">&nbsp;</td></tr></table></td></tr>
<tr><td class="lado" style="padding:46px 64px 48px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="col capa" width="168" valign="top" style="width:168px;"><img src="https://www.editoragnosis.com.br/img/email/capa.jpg" width="168" alt="Capa de Tempo e Eternidade: uma montanha refletida na água, sob um céu vermelho" style="width:168px;height:auto;font-family:Georgia,serif;font-size:14px;color:#13293d;"></td>
<td class="col" valign="top" style="padding-left:32px;">
<h2 class="h2" style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:32px;line-height:37px;color:#13293d;">Próximo lançamento: Tempo&nbsp;e&nbsp;Eternidade</h2>
<p style="margin:14px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:18px;line-height:27px;color:#13293d;">Ananda K. Coomaraswamy percorre as tradições hindu, budista, grega, islâmica e cristã atrás de uma mesma intuição: a eternidade é o agora que não passa.</p>
<p style="margin:14px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:18px;line-height:27px;color:#13293d;">É o primeiro livro da Gnosis e a primeira edição brasileira da obra, com lançamento previsto para o início de 2027. Avisaremos você quando o livro estiver&nbsp;pronto.</p>
</td></tr></table>
</td></tr>

<!-- Rodapé -->
<tr><td class="lado" style="padding:0 64px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" style="height:1px;line-height:1px;font-size:1px;border-top:1px solid #c9d7e4;">&nbsp;</td></tr></table></td></tr>
<tr><td class="lado" style="padding:34px 64px 40px;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:15px;line-height:24px;color:#13293d;">
<p style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:21px;line-height:28px;">Até breve,<br>Editora Gnosis</p>
<p style="margin:20px 0 0;"><a href="https://www.instagram.com/editora.gnosis/" style="color:#005095;text-decoration:underline;">Seguir a Gnosis no Instagram</a><br><a href="mailto:contato@editoragnosis.com.br" style="color:#005095;text-decoration:underline;">contato@editoragnosis.com.br</a></p>
<p style="margin:20px 0 0;font-size:13px;line-height:20px;color:#40566a;">Você recebeu este e-mail porque se inscreveu na lista de espera em editoragnosis.com.br. <a href="{{link_descadastro}}" style="color:#40566a;text-decoration:underline;">Sair da lista</a> ou ler a <a href="https://www.editoragnosis.com.br/privacidade" style="color:#40566a;text-decoration:underline;">política de privacidade</a>.</p>
</td></tr>

</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>
`;
