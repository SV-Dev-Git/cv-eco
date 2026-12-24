# CV éco-conçu

Mon CV en ligne, construit avec Next.js et Tailwind CSS : https://sv-dev-git.github.io/cv-eco/

## Résultat

[Website Carbon](https://www.websitecarbon.com/website/sv-dev-git-github-io-cv-eco/), test du 24 décembre 2026 (estimation) :

- note **A+**
- environ **0,02 g de CO₂** par visite
- plus propre que **96 %** des pages web testées

## Choix éco-responsables

- Page entièrement statique, sans calcul serveur à chaque visite
- Une seule image, de 5,6 Ko
- Aucune icône ni librairie d'interface
- Environ 198 Ko téléchargés par visite

## Lancer le projet

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # export statique dans out/
```

Le contenu du CV se modifie dans `app/lib/data.ts`. Chaque `git push` sur `main` met le site à jour.
