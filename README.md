# Site de mariage (Astro, FR / ES / EN)

## Démarrer
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère /dist
```

## Où modifier quoi
| Je veux changer… | Fichier |
|---|---|
| Prénoms, date, lieu, horaires, hébergements, contacts, liens RSVP/cagnotte, guide de langue | `src/config.ts` |
| Tous les textes (FR / ES / EN) | `src/i18n/fr.json`, `es.json`, `en.json` |
| Couleurs, polices, espacements | `src/styles/global.css` (variables en haut) |
| Photos | `public/photos/` : `hero.jpg`, `story-1.jpg` à `story-4.jpg` |
| Domaine | `astro.config.mjs` (`site`) et `public/CNAME` |

## Déploiement GitHub Pages
1. Créez un dépôt GitHub et poussez le code sur la branche `main`.
2. Dépôt > Settings > Pages > Source : **GitHub Actions**.
3. Chaque `git push` redéploie le site (`.github/workflows/deploy.yml`).

## Nom de domaine
1. Achetez le domaine, puis chez le registrar ajoutez un enregistrement **CNAME** : `www` → `<votre-user>.github.io`
   (et 4 enregistrements **A** pour le domaine nu : 185.199.108.153, .109.153, .110.153, .111.153).
2. Dépôt > Settings > Pages > Custom domain : saisissez le domaine, cochez **Enforce HTTPS**.
3. Sans domaine pour l'instant : dans `astro.config.mjs` mettez `site: 'https://<user>.github.io'` et `base: '/<nom-du-depot>'`, et supprimez `public/CNAME`.

## Bon à savoir
- Le site est en `noindex` (meta + `robots.txt`) : il n'apparaît pas dans Google.
- Photos : pensez à les compresser (WebP/JPG, < 300 Ko chacune).
- Les fleurs sont des SVG (`src/components/Flower.astro`) : changez couleur et taille via les props.
