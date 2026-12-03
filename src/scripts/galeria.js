// Galeria "O que eu faço": rolar para baixo move os painéis para o lado.
import { poucoMovimento, limitar } from './movimento.js';

const galeria = document.querySelector('.galeria');
if (galeria && !poucoMovimento) {
  const trilho = galeria.querySelector('.galeria-trilho');
  const paineis = galeria.querySelectorAll('.painel');
  const contador = galeria.querySelector('[data-atual]');
  let distancia = 0;
  let pedido = false;
  let presa = false;
  let ultimoG = -1; // último progresso aplicado

  function medir() {
    // Em telas muito baixas (celular deitado) o painel não cabe preso: fica a rolagem lateral normal.
    presa = innerHeight >= 560;
    galeria.classList.toggle('galeria-presa', presa);
    if (!presa) { galeria.style.height = ''; trilho.style.transform = ''; return; }
    distancia = Math.max(trilho.scrollWidth - innerWidth, 0);
    // A altura da seção = altura da tela + o quanto o trilho precisa andar.
    galeria.style.height = `${innerHeight + distancia}px`;
    ultimoG = -1;
    quadro();
  }
  function quadro() {
    pedido = false;
    if (!presa) return;
    const p = limitar(-galeria.getBoundingClientRect().top / distancia || 0);
    if (p === ultimoG) return; // fora da galeria o valor não muda: nada a fazer
    ultimoG = p;
    trilho.style.transform = `translate3d(${(-distancia * p).toFixed(1)}px, 0, 0)`;
    galeria.style.setProperty('--g', p.toFixed(4));
    contar(p);
  }
  function contar(p) {
    const atual = Math.min(paineis.length, Math.round(p * (paineis.length - 1)) + 1);
    if (contador && contador.textContent !== String(atual)) contador.textContent = atual;
  }
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }, { passive: true });
  // Sem o modo preso, o contador acompanha a rolagem lateral do próprio trilho.
  trilho.addEventListener('scroll', () => {
    if (!presa) contar(limitar(trilho.scrollLeft / Math.max(trilho.scrollWidth - trilho.clientWidth, 1)));
  }, { passive: true });
  addEventListener('resize', medir);
  addEventListener('load', medir);
  medir();
}
