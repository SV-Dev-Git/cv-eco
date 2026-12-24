## CV éco-responsable - Next.js

Site CV statique construit avec le framework Next.js (App Router), sur la même structure que le tutoriel officiel [Next.js Learn](https://nextjs.org/learn).

### Lancer le projet

```bash
pnpm install
pnpm dev      # développement : http://localhost:3000
pnpm build    # export statique dans out/
```

### Mise en ligne

À chaque `git push` sur `main`, GitHub Actions (`.github/workflows/deploy.yml`) construit le site et le publie sur GitHub Pages.
Dans le dépôt, **Settings → Pages → Source** doit être réglé sur **GitHub Actions**. Si le dépôt change de nom, adapter `basePath` dans `next.config.ts`.

### Structure

```
app/
  layout.tsx        # layout racine (police, métadonnées, CSS global)
  page.tsx          # page d'accueil = le CV
  lib/
    definitions.ts  # types TypeScript des données
    data.ts         # contenu du CV (à modifier)
  ui/
    fonts.ts        # police via next/font
    global.css      # Tailwind
    cv/             # composants du CV
public/             # fichiers statiques (images…)
```

Pour modifier le contenu du CV : `app/lib/data.ts`.
Pour changer la photo : remplacer `public/photo-cv.jpg` (ou déposer une autre image et mettre à jour l'import `photo` dans `data.ts`).

### Pourquoi ce site est éco-responsable

1. **Page 100 % statique** : aucune donnée dynamique, Next.js pré-génère le HTML au build. Pas de calcul serveur à chaque visite, hébergé sous forme de simples fichiers sur GitHub Pages.
2. **Zéro JavaScript applicatif côté client** : uniquement des Server Components, pas de `'use client'`. Le navigateur télécharge et exécute le minimum.
3. **Peu de dépendances, installées avec pnpm** : pas de librairie d'UI, et aucune icône : de simples libellés texte suffisent. pnpm partage les paquets via un store global (liens physiques) au lieu de les dupliquer dans chaque projet.
4. **CSS minimal** : Tailwind ne génère que les classes utilisées. Une seule police (Inter, sous-ensemble latin), auto-hébergée par `next/font` : pas de requête vers Google Fonts.
5. **Image légère** : une seule image, la photo (`public/photo-cv.jpg`), déjà réduite à 320×320 et compressée : 5,6 Ko. Elle est marquée `priority` car visible dès l'arrivée sur la page.
