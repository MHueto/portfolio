// Dados gerais do portfólio. Mude aqui e o site inteiro acompanha.

// O endereço vem do astro.config.mjs (site + base): não precisa mudar aqui.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// Monta um link interno com o começo certo: caminho('/projetos/') vira '/portfolio/projetos/'.
export const caminho = (c) => base + c;

export const site = {
  url: import.meta.env.SITE.replace(/\/$/, '') + base, // ex.: https://mhueto.github.io/portfolio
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
