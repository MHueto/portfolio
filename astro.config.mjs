// Configuração do Astro. O site é estático: o build gera HTML puro em dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mateushueto.com.br', // trocar se o domínio final for outro
  // A barra de ferramentas do Astro (só em desenvolvimento) atrapalha as capturas de tela.
  devToolbar: { enabled: false },
});
