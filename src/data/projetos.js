// Projetos do portfólio. Cada item vira uma linha na lista e uma página em /projetos/<slug>/.
// categoria: 'Cliente real', 'Projeto pessoal' ou 'Conceito' (negócio fictício, sempre identificado como tal).
// Nos projetos reais, só fatos: nada de números ou depoimentos inventados.
// Para adicionar um projeto: crie a pasta src/assets/projetos/<slug>/ com as imagens, importe aqui e copie um bloco.
import eletrominDepois from '../assets/projetos/eletromin/depois.png';
import eletrominAntes from '../assets/projetos/eletromin/antes.png';
import eletrominCelular from '../assets/projetos/eletromin/depois-celular.png';
import cafeAntes from '../assets/projetos/ponto-do-cafe/antes.png';
import cafeDesktop from '../assets/projetos/ponto-do-cafe/computador.png';
import cafeCelular from '../assets/projetos/ponto-do-cafe/celular.png';
import chapaDesktop from '../assets/projetos/chapa-41/computador.png';
import chapaCelular from '../assets/projetos/chapa-41/celular.png';
import lambeijoDesktop from '../assets/projetos/lambeijo/computador.png';
import lambeijoCelular from '../assets/projetos/lambeijo/celular.png';
import memoriasJogo from '../assets/projetos/memorias-perdidas/tela-inicial.png';
import memoriasRoma from '../assets/projetos/memorias-perdidas/roma.png';

export const projetos = [
  {
    slug: 'eletromin',
    nome: 'Eletromin',
    categoria: 'Cliente real',
    tipo: 'Site para loja de materiais elétricos e hidráulicos',
    ano: '2026',
    resumo:
      'Redesenho completo do site de uma loja real: catálogo por departamento, pedido de orçamento pelo WhatsApp e páginas pensadas para aparecer no Google.',
    capa: eletrominDepois,
    capaAlt: 'Página inicial do novo site da Eletromin, com busca no catálogo e botões para catálogo e WhatsApp.',
    antesDepois: {
      antes: eletrominAntes,
      depois: eletrominDepois,
      altAntes: 'Site antigo da Eletromin, com texto longo e pouca orientação para o cliente.',
      altDepois: 'Novo site da Eletromin, com busca, chamada clara e botões de ação.',
    },
    imagens: [
      { src: eletrominCelular, alt: 'Novo site da Eletromin aberto no celular.', legenda: 'No celular', celular: true },
    ],
    entregas: [
      'Site com 17 páginas, organizado por departamentos, serviços e guias',
      'Pedido de orçamento montado num formulário e enviado pelo WhatsApp',
      'Páginas preparadas para aparecer no Google, com mapa do site e os dados da loja',
      'Mapa que só carrega quando a pessoa pede, para o site abrir mais rápido',
      'Cores com contraste conferido, para ler bem em qualquer tela',
    ],
    links: [{ rotulo: 'Ver o site antigo', url: 'https://www.eletromin.com.br/' }],
    nota: 'A versão nova está em fase de publicação.',
  },
  {
    slug: 'ponto-do-cafe',
    nome: 'Ponto do Café',
    categoria: 'Conceito',
    tipo: 'Cafeteria: um site antigo meu, refeito do zero',
    ano: '2026',
    resumo:
      'Uma cafeteria fictícia que nasceu como um site de estudo meu. Refiz do zero, com o mesmo cardápio e os mesmos horários, para mostrar a diferença entre um site que só existe e um site que dá vontade de visitar.',
    capa: cafeDesktop,
    capaAlt: 'Novo site do Ponto do Café: título em letra serifada e a ilustração de uma xícara vista de cima.',
    antesDepois: {
      antes: cafeAntes,
      depois: cafeDesktop,
      altAntes: 'Site antigo do Ponto do Café: menu marrom, título centralizado e uma foto do salão.',
      altDepois: 'Site novo do Ponto do Café: título grande, horário à vista e ilustração de uma xícara.',
    },
    imagens: [
      { src: cafeCelular, alt: 'Site novo do Ponto do Café aberto no celular.', legenda: 'No celular', celular: true },
    ],
    entregas: [
      'O mesmo cardápio e os mesmos horários do original, organizados para ler no celular',
      'Horário de funcionamento à vista logo no começo da página',
      'Formulário só com o necessário (o antigo pedia até senha), que abre o WhatsApp com a mensagem pronta',
      'Identidade nova: tipografia, cores e a ilustração da xícara feitas em código',
    ],
    links: [
      { rotulo: 'Abrir o site novo', url: '/conceitos/ponto-do-cafe/' },
      { rotulo: 'Ver o site antigo', url: 'https://mhueto.github.io/' },
    ],
  },
  {
    slug: 'chapa-41',
    nome: 'Chapa 41',
    categoria: 'Conceito',
    tipo: 'Site de hamburgueria com cardápio e pedido pelo WhatsApp',
    ano: '2026',
    resumo:
      'Hamburgueria fictícia para mostrar um site de comida com personalidade: cardápio com filtro por categoria, combo em destaque e pedido com a mensagem já escrita.',
    capa: chapaDesktop,
    capaAlt: 'Site da Chapa 41: fundo escuro, título "Prensado na chapa, na sua frente" em amarelo e creme e a ilustração de um hambúrguer duplo.',
    imagens: [
      { src: chapaDesktop, alt: 'Página inicial da Chapa 41 no computador.', legenda: 'No computador' },
      { src: chapaCelular, alt: 'Página inicial da Chapa 41 no celular.', legenda: 'No celular', celular: true },
    ],
    entregas: [
      'Cardápio com filtro por categoria, feito só com HTML e CSS',
      'Combo da casa em destaque, com preço grande e um botão só',
      'Pedido pelo WhatsApp com a mensagem já escrita',
      'Ilustração do hambúrguer desenhada em código, sem foto de banco de imagens',
    ],
    links: [{ rotulo: 'Abrir o site', url: '/conceitos/chapa-41/' }],
  },
  {
    slug: 'lambeijo',
    nome: 'Lambeijo',
    categoria: 'Conceito',
    tipo: 'Site de pet shop com preços por porte e agendamento',
    ano: '2026',
    resumo:
      'Pet shop fictício de banho e tosa: o preço muda conforme o porte do pet, as dúvidas comuns já estão respondidas e o agendamento sai em três passos pelo WhatsApp.',
    capa: lambeijoDesktop,
    capaAlt: 'Site da Lambeijo: fundo azul-claro, título "Seu pet volta cheiroso, calmo e feliz" e um cachorro desenhado numa banheira de espuma.',
    imagens: [
      { src: lambeijoDesktop, alt: 'Página inicial da Lambeijo no computador.', legenda: 'No computador' },
      { src: lambeijoCelular, alt: 'Página inicial da Lambeijo no celular.', legenda: 'No celular', celular: true },
    ],
    entregas: [
      'Tabela que mostra o preço do porte escolhido, feita só com HTML e CSS',
      'Perguntas frequentes que abrem e fecham sem JavaScript',
      'Agendamento explicado em três passos, com botão para o WhatsApp',
      'Mascote e bolhas de sabão desenhados em código',
    ],
    links: [{ rotulo: 'Abrir o site', url: '/conceitos/lambeijo/' }],
  },
  {
    slug: 'memorias-perdidas',
    nome: 'Memórias Perdidas',
    categoria: 'Projeto pessoal',
    tipo: 'Jogo educativo em pixel art no navegador',
    ano: '2026',
    resumo:
      'Uma aventura histórica em que o jogador investiga memórias alteradas da Roma Antiga. Roda direto no navegador, sem instalar nada.',
    capa: memoriasJogo,
    capaAlt: 'Tela inicial do jogo Memórias Perdidas, com o título em pixel art diante de uma escola.',
    pixel: true,
    imagens: [
      { src: memoriasJogo, alt: 'Menu inicial do jogo, com as opções Jogar, Opções e Como jogar.', legenda: 'Tela inicial' },
      { src: memoriasRoma, alt: 'Cenário em pixel art da entrada de Roma, com muralhas, um arco e bancas de mercado ao pôr do sol.', legenda: 'Cenário de Roma' },
    ],
    entregas: [
      'Escola, o Cofre das Memórias e quatro etapas jogáveis de Roma',
      'Diálogos, exploração e comparação de pistas com registros históricos',
      'Controle pelo teclado e manual dentro do jogo',
      'Publicado no GitHub Pages: abre direto no navegador, sem instalar nada',
    ],
    links: [
      { rotulo: 'Jogar no navegador', url: 'https://mhueto.github.io/Memorias_perdidas/' },
      { rotulo: 'Ver o código no GitHub', url: 'https://github.com/MHueto/Memorias_perdidas' },
    ],
  },
];
