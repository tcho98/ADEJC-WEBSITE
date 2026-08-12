# ADEJC — Site web officiel

**Association pour le Développement et l'Encadrement des Jeunes au Cameroun**

Site web de l'association ADEJC, basée à Douala, qui accompagne les jeunes à travers le **mentorat** et le **basketball** — une alternative concrète à la rue, à l'alcool et aux mauvaises fréquentations.

🔗 **Site en ligne :** _à venir_
🏀 **Fondée en 2019** par Bassong Gaël

---

### Stack technique

`Next.js 15` · `React 19` · `TypeScript` · `Tailwind CSS` · `Supabase` (base de données + stockage) · Déployé sur `Vercel`

### Fonctionnalités

- Vitrine complète de l'association (accueil, à propos, événements, galerie, blog, contact)
- **Carrousel photo animé** en page d'accueil, avec compte à rebours en temps réel (jours/heures/minutes/**secondes**) pour le prochain événement
- Espace de gestion **sans code**, protégé par mot de passe, pour : **événements**, **galerie**, **mentors** et **articles de blog** — chacun avec upload de photo
- Chaque article de blog a sa propre page (générée automatiquement à partir du titre)
- Accès admin discret (lien en petit dans le pied de page, pas dans le menu principal — plus professionnel qu'un lien "Connexion" visible par tous)
- Toutes les données stockées dans Supabase (base de données + stockage photos)
- Charte graphique maison (bleu épuré / blanc / orange chaleureux — Sora, Newsreader, IBM Plex Mono)

---

Site Next.js (App Router) + Tailwind CSS + Supabase, avec un espace
administrateur simple pour publier les événements sans toucher au code.

## Ce qui est prêt

- Page d'accueil (avec carrousel et compte à rebours animé), page Événements,
  page À propos (mentors dynamiques, emplacement pour la bio du fondateur),
  page Galerie, page Contact, page Blog (avec pages d'articles individuelles).
- Espace admin protégé par mot de passe (`/admin/login`), avec un menu de
  navigation entre 4 sections : **Événements**, **Galerie**, **Mentors**,
  **Articles** — ajout/suppression avec upload de photo pour chacune.
- Base de données Supabase (tables `events`, `gallery_photos`, `mentors`,
  `articles` + un espace de stockage par type de photo).

## Ce qu'il reste à faire avant la mise en ligne

- Remplir les vrais textes de "À propos" (histoire complète, bio de BASSONG
  Gael) — les mentors, eux, se gèrent maintenant depuis `/admin/mentors`.
- Brancher le formulaire de contact et la newsletter sur un vrai service
  d'envoi d'email (actuellement ils ne font que confirmer côté écran).
- Remplacer les photos IA par de vraies photos de l'association, quand
  disponibles.

---

## 1. Installer les outils (une seule fois sur votre machine)

- [Node.js](https://nodejs.org) version 18.18 ou plus (choisissez "LTS")
- Un compte [Supabase](https://supabase.com) (gratuit)
- Un compte [Vercel](https://vercel.com) (gratuit) pour la mise en ligne
- Un compte [GitHub](https://github.com) (gratuit) pour héberger le code

## 2. Créer le projet Supabase (la base de données)

1. Sur [supabase.com](https://supabase.com), cliquez **New project**.
2. Une fois créé, allez dans **SQL Editor** → **New query**.
3. Ouvrez le fichier `supabase/schema.sql` de ce projet, copiez tout son
   contenu, collez-le dans l'éditeur SQL, et cliquez **Run**.
   → Cela crée la table `events` et l'espace de stockage des photos.
4. Allez dans **Project Settings → API**. Vous y trouverez trois valeurs à
   copier dans votre fichier `.env.local` (étape suivante) :
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` (cliquez "Reveal") → `SUPABASE_SERVICE_ROLE_KEY`
     ⚠️ Cette dernière clé est secrète — ne la partagez jamais publiquement.

## 3. Configurer le projet en local

```bash
# Dans le dossier du projet
cp .env.local.example .env.local
```

Ouvrez `.env.local` et remplissez les 5 valeurs (les 3 de Supabase, plus un
mot de passe admin de votre choix et une clé de session aléatoire — vous
pouvez générer cette dernière avec `openssl rand -hex 32` dans un terminal,
ou simplement inventer une longue phrase aléatoire).

```bash
npm install
npm run dev
```

Le site est alors visible sur **http://localhost:3000**, et l'espace admin
sur **http://localhost:3000/admin/login**.

## 4. Mettre le site en ligne (Vercel, gratuit)

1. Créez un dépôt sur GitHub et poussez-y ce projet (`git init`, `git add .`,
   `git commit -m "premier envoi"`, puis suivez les instructions de GitHub
   pour "push an existing repository").
2. Sur [vercel.com](https://vercel.com), cliquez **Add New → Project**,
   choisissez ce dépôt GitHub.
3. Dans les réglages du projet Vercel, section **Environment Variables**,
   ajoutez les 5 mêmes variables que dans votre `.env.local`.
4. Cliquez **Deploy**. Après quelques minutes, votre site est en ligne avec
   une adresse `https://....vercel.app` (un nom de domaine personnalisé
   pourra être branché ensuite, dans Vercel → Settings → Domains).

## 5. Utiliser l'espace admin au quotidien

L'accès n'est **pas** affiché dans le menu du site (pour rester discret aux
yeux des visiteurs) — il se trouve tout en bas de chaque page, en petit,
sous le lien "Espace équipe". Autant le mettre en favori dans le navigateur.

1. Aller sur `https://votre-site.vercel.app/admin/login`
2. Entrer le mot de passe (celui défini dans `ADMIN_PASSWORD`)
3. Un menu en haut de la page permet de naviguer entre les 4 sections :
   **Événements**, **Galerie**, **Mentors**, **Articles**
4. Dans chaque section, un formulaire permet d'ajouter un élément (avec
   photo), et la liste en dessous permet de le supprimer si besoin
5. Tout ajout/suppression apparaît **immédiatement** sur le site public,
   sans avoir besoin de redéployer quoi que ce soit

## Notes techniques

- Palette et typographies reprennent la charte graphique ADEJC (bleu épuré,
  blanc, orange chaleureux — polices Sora / Newsreader / IBM Plex Mono).
- L'espace admin utilise un mot de passe unique partagé par l'équipe (pas de
  comptes individuels) — suffisant pour une petite association, mais à
  garder en tête si plusieurs personnes doivent un jour avoir des accès
  différents.
- Les images sont pour l'instant des photos générées par IA à titre
  d'exemple, à remplacer par de vraies photos quand vous les aurez.

## Licence

Ce projet est la propriété de l'association ADEJC. Le code peut être consulté
et réutilisé à titre d'inspiration ; merci de contacter l'association avant
toute réutilisation commerciale.

---

Fait avec Amour pour la jeunesse de Douala.