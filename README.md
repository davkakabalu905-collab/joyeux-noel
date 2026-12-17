# LUBUM NOËL — La magie du partage 🎄

Plateforme de création et de partage de cartes de vœux numériques, née à **Lubumbashi (RD Congo)**. Créez une carte personnalisée en quelques secondes et envoyez-la à un proche grâce à un lien unique — aucune inscription requise.

## ✨ Fonctionnalités

- **4 catégories** avec photographies dédiées : Amour, Parents, Amis, Collègues
- **Formulaire simple** : expéditeur, destinataire, message pré-écrit modifiable librement
- **Lien unique par carte**, partageable en 1 clic vers **WhatsApp**, **Facebook** et le partage natif du téléphone
- **Expérience d'ouverture immersive** pour le destinataire : enveloppe scellée → animation d'ouverture → carte révélée avec les noms et le message
- **Aucune inscription**, autant de cartes que l'on veut, chacune pour une seule personne
- 100 % responsive, priorité **mobile**, images WebP optimisées, animations légères (respect de `prefers-reduced-motion`)

## 🛠 Architecture technique

| Couche | Choix |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Style | CSS moderne (variables, dégradés, courbes dorées) — zéro dépendance UI |
| Base de données | **Supabase (PostgreSQL)** avec sécurité par Row Level Security |
| Mode sans BDD | « mode lien » : la carte est encodée dans le lien partagé (fonctionne sans configuration) |
| Hébergement | GitHub Pages via GitHub Actions (déploiement natif, sans token) |
| Typographies | Playfair Display (serif élégant) + Poppins |

### Structure du projet

```
app/
  app/                    # Pages (App Router)
    page.tsx              # Accueil : hero, catégories, étapes, à propos, footer
    creer/                # Formulaire de création (?cat=amour|parents|amis|collegues)
    carte/[id]/           # Révélation d'une carte par identifiant (mode BDD)
    carte/lien/           # Révélation d'une carte encodée dans le lien (mode sans BDD)
    not-found.tsx         # Fallback SPA : sert les cartes sur GitHub Pages
  components/
    Workflow.tsx          # Formulaire + écran de succès avec partage
    CardReveal.tsx        # Enveloppe → animation → carte finale
  lib/
    messages.ts           # Catégories + messages pré-écrits
    cards.ts              # Création/lecture de cartes (Supabase ou mode lien)
    config.ts             # Chemins de base et URL du site
  public/images/          # Photographies WebP optimisées
supabase/schema.sql       # Schéma + règles de sécurité (RLS)
.github/workflows/deploy.yml
```

## 🔐 Base de données (Supabase)

1. Créez un projet gratuit sur [supabase.com](https://supabase.com)
2. Ouvrez **SQL Editor** et exécutez le contenu de `supabase/schema.sql`
3. Copiez **Settings → API** : l'URL du projet et la clé `anon`
4. Renseignez-les dans `app/.env.local` :

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

**Sécurité** : la clé `anon` est publique par conception ; les règles RLS n'autorisent que **l'insertion** d'une carte et **la lecture d'une seule carte à la fois** (via l'en-tête `x-card-id`). Aucune modification, suppression ni liste des cartes n'est possible.

Sans configuration Supabase, l'application fonctionne automatiquement en **« mode lien »** : le contenu de la carte est encodé dans le lien partagé — tout fonctionne immédiatement.

## 🚀 Développement et déploiement

```bash
cd app
npm install
npm run dev        # http://localhost:3000
npm run build      # site statique dans app/out
```

Le déploiement est automatique : chaque `push` sur `main` déclenche GitHub Actions (`.github/workflows/deploy.yml`) qui compile et publie le site. Aucun token n'est nécessaire — les permissions natives GitHub Actions sont utilisées.

## 📄 Licences

Les photographies ont été générées spécifiquement pour ce projet (usage libre). Typographies Google Fonts (licence Open Font).
