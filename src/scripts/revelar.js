// Textos com a classe .revela aparecem linha por linha quando entram na tela.
// Sem JS ou com "reduzir movimento", o texto já aparece pronto.
import { poucoMovimento } from './movimento.js';

const revelar = document.querySelectorAll('.revela');
if ('IntersectionObserver' in window && !poucoMovimento) {
  document.documentElement.classList.add('revelar-ativo');
  const olho = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (item.isIntersecting) { item.target.classList.add('visivel'); olho.unobserve(item.target); }
    });
  }, { threshold: 0.2 });
  revelar.forEach((el) => olho.observe(el));
}
