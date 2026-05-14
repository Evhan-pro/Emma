# Portfolio — Emma Ely
> Next.js 14 · App Router · Tailwind CSS · Supabase · NextAuth · Framer Motion

---

## Stack

| Couche | Outil |
|--------|-------|
| Framework | Next.js 14 (App Router) |
| Styles | Tailwind CSS |
| Animations | Framer Motion |
| Base de données | Supabase (PostgreSQL) |
| Stockage images | Supabase Storage |
| Auth admin | NextAuth.js (Credentials) |
| Déploiement | Vercel |

---

## Installation

```bash
git clone <repo>
cd portfolio
npm install
```

---

## Configuration

### 1. Variables d'environnement

Copier `.env.local.example` en `.env.local` et remplir :

```bash
cp .env.local.example .env.local
```

Renseigner :
- `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` — trouvables dans le dashboard Supabase → Settings → API
- `SUPABASE_SERVICE_ROLE_KEY` — idem, ne jamais exposer côté client
- `NEXTAUTH_SECRET` — générer avec `openssl rand -base64 32`
- `ADMIN_EMAIL` — votre email de connexion admin
- `ADMIN_PASSWORD_HASH` — hash bcrypt de votre mot de passe

### 2. Générer le hash du mot de passe

```bash
node -e "const b=require('bcryptjs'); b.hash('VOTRE_MOT_DE_PASSE', 10).then(console.log)"
```

Coller le résultat dans `ADMIN_PASSWORD_HASH`.

### 3. Base de données Supabase

1. Créer un projet sur [supabase.com](https://supabase.com)
2. Aller dans **SQL Editor** → coller le contenu de `lib/schema.sql` → **Run**
3. Aller dans **Storage** → **New bucket** → nom : `media` → cocher **Public**

---

## Lancement local

```bash
npm run dev
# → http://localhost:3000
```

---

## Structure du projet

```
portfolio/
├── app/
│   ├── page.tsx                  # Accueil (hero + listing projets)
│   ├── projets/
│   │   ├── page.tsx              # Grille projets graphiques
│   │   └── [slug]/page.tsx       # Page projet unique
│   ├── focus/page.tsx            # Page Focus (onglets + Orizon)
│   ├── a-propos/page.tsx         # Qui je suis
│   ├── admin/
│   │   ├── page.tsx              # Dashboard admin (liste projets)
│   │   ├── login/page.tsx        # Connexion
│   │   ├── projets/
│   │   │   ├── nouveau/          # Créer un projet
│   │   │   └── [id]/             # Modifier un projet
│   │   └── a-propos/             # Modifier la page about
│   └── api/
│       ├── auth/[...nextauth]/   # NextAuth handler
│       ├── projects/             # CRUD projets
│       ├── upload/               # Upload images → Supabase Storage
│       └── about/                # Contenu about
├── components/
│   ├── layout/Navbar.tsx
│   ├── ui/
│   │   ├── CustomCursor.tsx
│   │   ├── PageTransition.tsx
│   │   └── CategoryPill.tsx
│   ├── project/
│   │   ├── HeroSection.tsx
│   │   ├── ProjectListing.tsx    # Listing accueil avec hover preview
│   │   └── FocusClient.tsx       # Onglets focus + Orizon
│   └── admin/
│       ├── AdminSidebar.tsx
│       ├── AdminProjectList.tsx
│       ├── ProjectForm.tsx
│       └── AdminAboutForm.tsx
├── lib/
│   ├── supabase.ts               # Client Supabase
│   ├── data.ts                   # Fonctions de fetch
│   ├── auth.ts                   # Config NextAuth
│   └── schema.sql                # Schéma SQL à exécuter dans Supabase
└── types/index.ts                # Types TypeScript + constantes catégories
```

---

## Déploiement Vercel

```bash
npm i -g vercel
vercel
```

Renseigner les mêmes variables d'environnement dans le dashboard Vercel → Settings → Environment Variables.

---

## Ajouter un projet (via admin)

1. Aller sur `/admin` et se connecter
2. Cliquer **+ Nouveau projet**
3. Remplir le formulaire, uploader les images
4. Cocher **Publier** pour le rendre visible
5. Sauvegarder

---

## Règles design (rappel)

- Typographie 100% linéale : Syne (titres) + DM Sans (corps)
- Palette : ivoire chaud · terra · coral · bordeaux · ocre
- Les projets Focus ne sont **pas cliquables** (hover bio uniquement)
- Images optimisées automatiquement via `next/image` (WebP/AVIF)
- Curseur custom actif sur toutes les pages sauf admin
