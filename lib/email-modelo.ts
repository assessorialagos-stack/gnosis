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
  .fora{padding:6px 8px 12px !important}
  .lado{padding-left:22px !important;padding-right:22px !important}
  .h1{font-size:35px !important;line-height:39px !important}
  .h2{font-size:29px !important;line-height:34px !important}
  .col{display:block !important;width:auto !important;padding-left:0 !important;padding-right:0 !important}
  .capa{padding-bottom:28px !important;text-align:center !important}
  .capa img{width:230px !important;margin:0 auto !important}
  .marca{padding-bottom:26px !important}
  .pessoa{padding-bottom:20px !important}
  .ultima{padding-bottom:0 !important}
  .botao{width:100% !important}
  .botao a{display:block !important}
  .topo{width:100% !important}
}
</style>
</head>
<body style="margin:0;padding:0;background:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#ffffff;">Novidades e próximos lançamentos da editora chegam por aqui. Seu PDF já está disponível.&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;&#8199;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff">
<tr><td class="fora" align="center" style="padding:8px 12px 24px;">
<!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#ffffff;" bgcolor="#ffffff">

<tr><td align="center" style="padding:24px 20px 22px;">
<a href="https://www.editoragnosis.com.br/" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/logo-azul.png" width="170" alt="Editora Gnosis" style="width:170px;height:auto;color:#005095;font-family:Georgia,serif;font-size:20px;"></a>
</td></tr>
<tr><td style="padding:0 0 14px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#005095" style="border-collapse:separate;background:#005095;border-radius:14px;"><tr><td class="lado" align="center" style="padding:0 60px 46px;border-radius:14px;">
<img src="https://www.editoragnosis.com.br/img/email/arvore-topo.jpg" class="topo" width="480" alt="Gravura de uma árvore de cabeça para baixo, com as raízes no céu e a copa voltada para a terra" style="width:480px;max-width:100%;height:auto;margin:0 auto;color:#ffffff;font-family:Georgia,serif;font-size:16px;line-height:22px;">
<h1 class="h1" style="margin:18px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:43px;line-height:47px;color:#ffffff;">Você está na lista da&nbsp;Gnosis</h1>
<p style="margin:18px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:29px;color:#ffffff;">{{saudacao}} A partir de agora, você recebe por <span style="white-space:nowrap;">e-mail</span> as novidades e os próximos lançamentos da Editora Gnosis. O PDF de <em>A&nbsp;Árvore&nbsp;Invertida</em> já é seu.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="botao" align="center" style="margin:28px auto 0;border-collapse:separate;"><tr><td align="center" bgcolor="#e30613" style="background:#e30613;border-radius:4px;">
<a href="{{link_pdf}}" style="display:inline-block;padding:17px 44px;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:18px;line-height:22px;color:#ffffff;text-decoration:none;border-radius:4px;">Baixar o PDF</a>
</td></tr></table>
</td></tr></table>
</td></tr>
<tr><td class="lado" style="padding:34px 40px 46px;">
<h2 class="h2" style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:34px;line-height:39px;color:#005095;">Livros sobre símbolo, mito e&nbsp;metafísica</h2>
<p style="margin:16px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:29px;color:#13293d;">Obras fundamentais sobre esses temas estão esgotadas, mal traduzidas ou nunca chegaram ao português. A Gnosis existe para devolver essas fontes ao leitor brasileiro, com tradução cuidadosa e edição que honra o&nbsp;texto.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:28px;"><tr>
<td class="col pessoa" width="33%" valign="top" style="width:33%;padding-right:16px;"><p style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:24px;color:#13293d;">Alexandre Sugamosto</p><p style="margin:5px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:14px;line-height:20px;color:#40566a;">Edição especializada</p></td>
<td class="col pessoa" width="33%" valign="top" style="width:33%;padding-right:16px;"><p style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:24px;color:#13293d;">Marcos Monteiro</p><p style="margin:5px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:14px;line-height:20px;color:#40566a;">Traduções e revisões técnicas</p></td>
<td class="col pessoa ultima" width="33%" valign="top" style="width:33%;padding-right:16px;"><p style="margin:0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:19px;line-height:24px;color:#13293d;">Wilson A. Chagas&nbsp;Jr.</p><p style="margin:5px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:14px;line-height:20px;color:#40566a;">Curadoria e consultoria editorial</p></td>
</tr></table>
</td></tr>
<tr><td style="padding:0 0 14px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#eaf1f7" style="border-collapse:separate;background:#eaf1f7;border-radius:14px;"><tr><td class="lado" align="left" style="padding:36px 36px;border-radius:14px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
<td class="col capa" width="236" valign="middle" style="width:236px;"><img src="https://www.editoragnosis.com.br/img/email/capa.jpg" width="236" alt="Capa de Tempo e Eternidade: uma montanha refletida na água, sob um céu vermelho" style="width:236px;height:auto;font-family:Georgia,serif;font-size:14px;color:#13293d;"></td>
<td class="col" valign="middle" style="padding-left:30px;">
<p style="margin:0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:15px;line-height:20px;color:#c40511;">Próximo lançamento</p>
<h2 class="h2" style="margin:6px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-weight:500;font-size:34px;line-height:37px;color:#13293d;">Tempo e&nbsp;Eternidade</h2>
<p style="margin:4px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-style:italic;font-size:18px;line-height:25px;color:#13293d;">Ananda K. Coomaraswamy</p>
<p style="margin:14px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:18px;line-height:26px;color:#13293d;">O autor percorre as tradições hindu, budista, grega, islâmica e cristã atrás de uma mesma intuição: a eternidade é o agora que não passa.</p>
<p style="margin:12px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:18px;line-height:26px;color:#13293d;">É o primeiro livro da Gnosis e a primeira edição brasileira da obra. Lançamento previsto para o início de&nbsp;2027. Avisaremos você quando ele estiver&nbsp;pronto.</p>
</td></tr></table>
</td></tr></table>
</td></tr>
<tr><td style="padding:0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#003f78" style="border-collapse:separate;background:#003f78;border-radius:14px;">
<tr><td style="padding:0;font-size:0;line-height:0;border-radius:14px 14px 0 0;"><img src="https://www.editoragnosis.com.br/img/email/padronagem.png" width="600" alt="" style="width:100%;height:auto;border-radius:14px 14px 0 0;"></td></tr>
<tr><td class="lado" style="padding:30px 40px 36px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr>
<td class="col marca" valign="top" style="text-align:left;"><a href="https://www.editoragnosis.com.br/" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/logo-branco.png" class="logorod" width="180" alt="Editora Gnosis" style="width:180px;height:auto;color:#ffffff;font-family:Georgia,serif;font-size:20px;"></a>
<p style="margin:16px 0 0;font-family:'EB Garamond',Garamond,Georgia,serif;font-size:18px;line-height:25px;color:#ffffff;">Símbolos, mitos, metafísica<br>e sabedoria perene em livros.</p></td>
<td class="col" width="250" valign="top" style="width:250px;padding-left:24px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td width="34" valign="middle" style="width:34px;padding:0px 0 0;"><a href="https://www.instagram.com/editora.gnosis/" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/icone-instagram.png" width="22" height="22" alt="" style="width:22px;height:22px;"></a></td><td valign="middle" style="padding:0px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:16px;line-height:22px;"><a href="https://www.instagram.com/editora.gnosis/" style="color:#ffffff;text-decoration:none;">@editora.gnosis</a></td></tr>
<tr><td width="34" valign="middle" style="width:34px;padding:12px 0 0;"><a href="https://www.editoragnosis.com.br/" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/icone-site.png" width="22" height="22" alt="" style="width:22px;height:22px;"></a></td><td valign="middle" style="padding:12px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:16px;line-height:22px;"><a href="https://www.editoragnosis.com.br/" style="color:#ffffff;text-decoration:none;">editoragnosis.com.br</a></td></tr>
<tr><td width="34" valign="middle" style="width:34px;padding:12px 0 0;"><a href="mailto:contato@editoragnosis.com.br" style="text-decoration:none;"><img src="https://www.editoragnosis.com.br/img/email/icone-email.png" width="22" height="22" alt="" style="width:22px;height:22px;"></a></td><td valign="middle" style="padding:12px 0 0;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:16px;line-height:22px;"><a href="mailto:contato@editoragnosis.com.br" style="color:#ffffff;text-decoration:none;">contato@editoragnosis.com.br</a></td></tr>
</table></td></tr></table>
<p style="margin:28px 0 0;padding:20px 0 0;border-top:1px solid #33658f;font-family:Urbanist,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:500;font-size:13px;line-height:20px;color:#dbe7f1;">Você recebeu este <span style="white-space:nowrap;">e-mail</span> porque se inscreveu na lista de espera em editoragnosis.com.br. Se não quiser mais receber, você pode <a href="{{link_descadastro}}" style="color:#ffffff;text-decoration:underline;">sair da lista</a>. Veja também a <a href="https://www.editoragnosis.com.br/privacidade" style="color:#ffffff;text-decoration:underline;">política de privacidade</a>.</p>
</td></tr></table>
</td></tr>

</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>
`;
