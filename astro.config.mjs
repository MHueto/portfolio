// Configuração do Astro. O site é estático: o build gera HTML puro em dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Endereço onde o site fica publicado. O site inteiro (links, SEO, sitemap) segue estas duas linhas.
  // Hoje: GitHub Pages, em https://mhueto.github.io/portfolio/
  // Com domínio próprio: site: 'https://seudominio.com.br' e base: '/'.
  site: 'https://mhueto.github.io',
  base: '/portfolio',
  // A barra de ferramentas do Astro (só em desenvolvimento) atrapalha as capturas de tela.
  devToolbar: { enabled: false },
});
