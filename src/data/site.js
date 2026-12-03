// Dados gerais do portfólio. Mude aqui e o site inteiro acompanha.
export const site = {
  url: 'https://mateushueto.com.br',  // trocar se o domínio final for outro (também em astro.config.mjs)
  nome: 'Mateus Hueto Silva',
  nomeCurto: 'Mateus',
  cargo: 'Desenvolvedor Web',
  titulo: 'Mateus Hueto | Desenvolvedor Web: sites sob medida para negócios',
  descricao:
    'Sites feitos à mão para negócios: rápidos no celular, fáceis de achar no Google e com identidade própria. Veja projetos e conceitos e peça um orçamento grátis.',
  whatsapp: '5519995027430',          // 55 + DDD + número, só dígitos
  whatsappVisivel: '(19) 99502-7430',
  // O e-mail fica dividido para robôs de spam não pegarem tão fácil; o JS junta as partes.
  emailUsuario: 'dev.hueto',
  emailDominio: 'gmail.com',
  instagram: '',                       // PREENCHER quando tiver, ex.: 'https://instagram.com/seuperfil'
  github: 'https://github.com/MHueto',
};

// Monta o link do WhatsApp com a mensagem pronta.
export function linkWhatsApp(mensagem) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
