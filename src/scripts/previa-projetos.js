// Lista de projetos: no computador, a prévia do projeto segue o cursor.

const lista = document.querySelector('.lista-projetos');
const previa = document.querySelector('.previa');
if (lista && previa && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 48rem)').matches) {
  let x = 0, y = 0, px = 0, py = 0, rodando = false;
  // As imagens da prévia só começam a carregar quando a lista está perto de aparecer.
  if ('IntersectionObserver' in window) {
    const olho = new IntersectionObserver((itens) => {
      if (itens.some((i) => i.isIntersecting)) { previa.classList.add('pronta'); olho.disconnect(); }
    }, { rootMargin: '400px' });
    olho.observe(lista);
  } else previa.classList.add('pronta');
  // A prévia fica ao lado do cursor (à direita; perto da borda, passa para a esquerda),
  // para não cobrir o nome do projeto.
  const alvo = () => {
    const w = previa.offsetWidth, h = previa.offsetHeight, folga = 32;
    return [
      x + folga + w > innerWidth ? x - folga - w : x + folga,
      Math.min(Math.max(y - h / 2, 16), innerHeight - h - 16),
    ];
  };
  const mover = () => { previa.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`; };
  const seguir = () => {
    // Anda 18% do caminho por quadro: a prévia "flutua" atrás do cursor.
    const [ax, ay] = alvo();
    px += (ax - px) * 0.18; py += (ay - py) * 0.18;
    mover();
    if (Math.abs(ax - px) + Math.abs(ay - py) > 0.5) requestAnimationFrame(seguir); else rodando = false;
  };
  lista.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!rodando) { rodando = true; requestAnimationFrame(seguir); }
  });
  lista.querySelectorAll('[data-previa]').forEach((link) => {
    const mostrar = (e) => {
      const img = previa.querySelector(`[data-slug="${link.dataset.previa}"]`);
      // Se a prévia estava escondida, ela já nasce no lugar certo (em vez de voar do canto da tela).
      if (!previa.classList.contains('visivel')) {
        if (e.type === 'focus') { const r = link.getBoundingClientRect(); x = r.left + r.width * 0.4; y = r.top + r.height / 2; }
        else { x = e.clientX; y = e.clientY; }
        [px, py] = alvo(); mover();
      }
      previa.querySelectorAll('img').forEach((i) => i.classList.toggle('ativa', i === img));
      previa.classList.toggle('visivel', Boolean(img));
    };
    link.addEventListener('pointerenter', mostrar);
    link.addEventListener('focus', mostrar);
  });
  lista.addEventListener('pointerleave', () => previa.classList.remove('visivel'));
  lista.addEventListener('focusout', (e) => { if (!lista.contains(e.relatedTarget)) previa.classList.remove('visivel'); });
}
