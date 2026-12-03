// ============================================================
// Abertura "WEB DEVELOPER"
// A rolagem vira um número de 0 a 1 (--p). O CSS usa esse número para:
//   0.00 a 0.50: as letras giram, uma depois da outra (onda);
//   0.50 a 0.90: a "câmera" se aproxima do traço do D;
//   0.72 a 0.94: o claro do site se espalha a partir de dentro da letra;
//   depois de 0.97: o palco some e o "Quem sou" se revela, já no topo da tela.
// O zoom fica limitado (até 9x) para as letras continuarem nítidas;
// quem "cobre" a tela é um círculo que cresce de dentro do D.
// A abertura anima para todo mundo, mesmo com "reduzir movimento" ligado (decisão do Mateus):
// ela só anda quando a pessoa rola, e o botão "Pular abertura" leva direto ao site.
// Se o JS falhar, a abertura fica parada e o site continua funcionando logo abaixo.
// ============================================================
import { limitar } from './movimento.js';

const raiz = document.documentElement;
raiz.classList.add('js');

const intro = document.getElementById('intro');

if (intro) {
  raiz.classList.add('com-abertura');

  // "Pular abertura": vai direto ao site, sem passar rolando pela animação.
  document.querySelector('.intro-pular')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: intro.offsetHeight - innerHeight, behavior: 'instant' });
    document.getElementById('inicio').focus({ preventScroll: true });
  });
  const texto = intro.querySelector('.intro-texto');
  const cobre = intro.querySelector('.intro-cobre');
  const alvo = intro.querySelector('[data-alvo]');
  let pedido = false;
  let raioMax = 0;
  let ultimoP = -1; // último progresso aplicado

  // Ajusta o tamanho da letra para o bloco ocupar ~90% da largura (e no máximo 70% da altura)
  // e marca o ponto do zoom: o meio do traço vertical do D.
  function ajustar() {
    raiz.classList.add('medindo'); // desliga giro e zoom só para medir
    texto.style.setProperty('--fs', '100px');
    const caixa = texto.getBoundingClientRect();
    const fs = Math.min((innerWidth * 0.9 * 100) / caixa.width, (innerHeight * 0.7 * 100) / caixa.height);
    texto.style.setProperty('--fs', fs.toFixed(2) + 'px');
    const t = texto.getBoundingClientRect();
    const d = alvo.getBoundingClientRect();
    const ox = d.left - t.left + d.width * 0.17;
    const oy = d.top - t.top + d.height * 0.5;
    texto.style.setProperty('--ox', ox + 'px');
    texto.style.setProperty('--oy', oy + 'px');
    // O ponto de origem não se move com o zoom, então o círculo nasce exatamente ali.
    const fx = t.left + ox, fy = t.top + oy;
    cobre.style.setProperty('--fx', fx + 'px');
    cobre.style.setProperty('--fy', fy + 'px');
    raioMax = Math.hypot(Math.max(fx, innerWidth - fx), Math.max(fy, innerHeight - fy)) + 20;
    raiz.classList.remove('medindo');
    ultimoP = -1; // medidas novas: força redesenhar
    quadro();
  }

  // Lê a rolagem e atualiza as variáveis (uma vez por quadro, no máximo).
  function quadro() {
    pedido = false;
    const percurso = intro.offsetHeight - innerHeight;
    const p = limitar(-intro.getBoundingClientRect().top / percurso);
    if (p === ultimoP) return; // nada mudou: economiza trabalho do navegador
    ultimoP = p;
    const z = limitar((p - 0.5) / 0.4);   // aproximação
    const c = limitar((p - 0.72) / 0.22); // claro se espalhando (cobre tudo em 0.94)
    intro.style.setProperty('--p', p.toFixed(4));
    texto.style.setProperty('--zoom', (1 + 8 * z * z).toFixed(3));
    cobre.style.setProperty('--r', (raioMax * c * c).toFixed(1) + 'px');
    // Com a tela toda clara, o palco some e o site aparece por baixo (ver .dentro no CSS).
    raiz.classList.toggle('dentro', p > 0.97);
  }

  function aoRolar() {
    if (!pedido) { pedido = true; requestAnimationFrame(quadro); }
  }

  addEventListener('scroll', aoRolar, { passive: true });
  addEventListener('resize', ajustar);
  document.fonts.ready.then(ajustar);
  ajustar();
}
