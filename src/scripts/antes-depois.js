// Antes/depois: o controle deslizante move a linha. Na primeira vez que aparece, dá uma "espiada".
import { poucoMovimento } from './movimento.js';

document.querySelectorAll('.comparar').forEach((caixa) => {
  const controle = caixa.querySelector('.comparar-controle');
  const mover = (v) => { caixa.style.setProperty('--pos', `${v}%`); controle.value = v; };
  controle.addEventListener('input', () => mover(controle.value));
  if (poucoMovimento || !('IntersectionObserver' in window)) return;
  const olho = new IntersectionObserver(([item]) => {
    if (!item.isIntersecting) return;
    olho.disconnect();
    // Espiada: 50% -> 20% -> 80% -> 50%, só uma vez e só se a pessoa ainda não mexeu.
    const passos = [20, 80, 50];
    let i = 0, tocou = false;
    controle.addEventListener('pointerdown', () => { tocou = true; }, { once: true });
    caixa.classList.add('espiando');
    const proximo = () => {
      if (tocou || i >= passos.length) { caixa.classList.remove('espiando'); return; }
      mover(passos[i++]);
      setTimeout(proximo, 900);
    };
    setTimeout(proximo, 400);
  }, { threshold: 0.5 });
  olho.observe(caixa);
});
