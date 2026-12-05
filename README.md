# Mes Études — application de révision (PWA)

Application installable (Windows, iPhone, Android) : tableau de bord (planning Mauria, DS, travaux à rendre), cours Junia en cartes, préparation TOEIC, parcours CPGE MPSI / PTSI sur deux ans, révisions espacées et progression.

- **Sans réglage**, elle tourne en **mode essai** : tout reste sur l'appareil.
- **Avec Supabase** (gratuit), elle passe en mode en ligne : comptes e-mail + mot de passe, progression synchronisée sur tous les appareils.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` | Coquille de l'application installable |
| `css/app.css` | Thème noir, couleurs de la charte |
| `config.js` | **Le seul fichier à modifier** : adresse et clé Supabase |
| `js/store.js` | Enregistrement des données (mode essai ou Supabase) |
| `js/quiz.js` | Questions : QCM, vrai/faux, relier, compléter, calcul, placer sur le cercle |
| `js/progress.js` | Statut des notions, répétition espacée J+1, J+3, J+7, J+21 |
| `js/planning.js` | Import du fichier .ics de Mauria, DS, travaux à rendre |
| `js/content/` | Contenus communs : CPGE (catalogue + chapitre Sommes), TOEIC |
| `supabase-schema.sql` | Création de la base de données sécurisée |

Les cours Junia **ne sont pas dans ce dossier** : ce sont des fichiers `.json` que tu importes dans l'application (Réglages → Importer un chapitre). Ils sont alors stockés dans ton compte, visibles par toi seul. Ne mets jamais ces fichiers dans le dépôt GitHub, qui est public.

## Mise en ligne (gratuite)

### 1. Supabase (comptes et base de données)
1. Crée un compte sur supabase.com (tu peux te connecter avec GitHub), puis **New project** (région : Europe, Paris ou Francfort). Choisis toi-même le mot de passe de la base et garde-le.
2. **SQL Editor → New query** : colle le contenu de `supabase-schema.sql`, puis **Run**.
3. **Authentication → Sign In / Providers → Email** : laisse « Email » activé et **désactive « Allow new users to sign up »**. Ainsi, seules les personnes que tu invites peuvent avoir un compte.
4. **Project Settings → API** : copie l'**URL du projet** et la clé **anon public** dans `config.js`.

### 2. GitHub Pages (mise en ligne de l'application)
1. Crée un compte sur github.com, puis un dépôt public nommé par exemple `mes-etudes`.
2. **Add file → Upload files** : dépose tout le contenu de ce dossier (pas le dossier lui-même), puis **Commit changes**.
3. **Settings → Pages** : Source « Deploy from a branch », branche `main`, dossier `/ (root)`. L'adresse apparaît au bout d'une minute : `https://<ton-pseudo>.github.io/mes-etudes/`.

### 3. Relier les deux
1. Dans Supabase : **Authentication → URL Configuration** : mets l'adresse GitHub Pages dans **Site URL** et dans **Redirect URLs**.
2. **Authentication → Users → Invite user** : invite ton adresse e-mail. Le lien reçu ouvre l'application, qui te demande de choisir ton mot de passe.
3. Pour inviter quelqu'un d'autre plus tard : même chose. Pour ouvrir l'application à tous : réactive « Allow new users to sign up » (il faudra alors ajouter un écran d'inscription).

### 4. Installer sur tes appareils
- iPhone / iPad : Safari → Partager → « Sur l'écran d'accueil ».
- Android : Chrome → menu ⋮ → « Installer l'application ».
- Windows : Edge ou Chrome → icône « Installer » dans la barre d'adresse.

## À savoir
- Supabase gratuit met le projet **en pause après 7 jours sans aucune utilisation** ; il se relance depuis le tableau de bord Supabase. En t'en servant chaque semaine, ça n'arrive pas.
- La clé « anon public » est faite pour être visible : la sécurité vient des règles de `schema.sql` (chacun ne voit que ses données).
- Plus tard, Supabase peut être installé sur ton propre PC serveur : il suffira de changer `config.js`.

## Format d'un chapitre (.json)
Voir `CHAPITRE-FORMAT.md`.
