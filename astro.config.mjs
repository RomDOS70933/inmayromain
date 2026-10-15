import { defineConfig } from 'astro/config';

// ⚠️ À adapter : votre domaine (ou https://<user>.github.io + base: '/<repo>' sans domaine perso)
export default defineConfig({
  site: 'https://prenom-et-prenom.com',
  output: 'static',
});
