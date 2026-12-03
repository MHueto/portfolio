// Coisas que todos os scripts de animação usam.

// ?animar na URL força as animações (útil para testar em PCs com as animações do Windows desligadas).
const forcar = new URLSearchParams(location.search).has('animar');

// true quando a pessoa pediu "reduzir movimento" no aparelho: aí as animações não rodam.
export const poucoMovimento = !forcar && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Prende um número entre 0 e 1.
export const limitar = (v) => Math.min(Math.max(v, 0), 1);
