# Extension de plateforme — NIC Djibouti / DJRegistry

Cette archive est un **ajout** au dépôt DJRegistry existant. Elle ne remplace pas `src/app/[locale]/page.tsx`, le header, le footer, les APIs de recherche/WHOIS, le fournisseur Registry, ni les contenus existants.

## Ce que cette extension ajoute

- Un espace d'administration sous `/admin`.
- Une authentification par mot de passe haché (`scrypt`) et session signée HttpOnly.
- Une base PostgreSQL pour les comptes administrateurs, demandes d'accréditation, signalements d'abus et journal d'audit.
- Des formulaires publics :
  - `/fr/registrars/application` et `/en/registrars/application`
  - `/fr/report-abuse` et `/en/report-abuse`
- Des pages de ressources FR/EN sur les règles d'accréditation, la politique d'abus, l'utilisation acceptable, les tarifs indicatifs et le contrat RRA.
- Une séparation entre le contenu public et les outils administratifs.

## Prérequis

- Projet DJRegistry existant (Next.js App Router, TypeScript, Tailwind CSS).
- Node.js conforme au `.nvmrc` du dépôt.
- PostgreSQL 14+ accessible depuis la machine Next.js.

## Installation dans PyCharm

1. Faites une copie complète du dossier `DJRegistry` ou créez une branche Git.
2. Extrayez cette archive.
3. Copiez le contenu du dossier `NIC-DJIBOUTI-PLATFORM-EXTENSION` dans la racine de `DJRegistry`.
4. Lorsque Windows demande de fusionner les dossiers, choisissez **Fusionner**. Ne supprimez aucun dossier existant.
5. Ajoutez les dépendances :

```bash
npm install pg
npm install -D @types/pg
```

6. Créez une base PostgreSQL vide, par exemple `nic_dj_registry`.
7. Exécutez le schéma SQL :

```bash
psql "$DATABASE_URL" -f database/001_admin_portal.sql
```

Sous Windows PowerShell, vous pouvez aussi ouvrir le fichier SQL dans pgAdmin et l'exécuter dans la base `nic_dj_registry`.

8. Ouvrez `.env.admin.example` et ajoutez ses variables à votre `.env.local` existant. **Ne remplacez pas** votre `.env.local` : conservez les variables déjà utilisées par DJRegistry.
9. Créez le premier compte administrateur :

```bash
node scripts/create-admin.mjs
```

Le script peut demander l'adresse e-mail et le nom complet s'ils ne sont pas fournis en variables d'environnement. Le mot de passe doit obligatoirement être défini dans `ADMIN_PASSWORD` (il n'est jamais demandé en clair dans le terminal). Il ne contient aucun mot de passe par défaut.

PowerShell :
```powershell
$env:DATABASE_URL="postgresql://UTILISATEUR:MOT_DE_PASSE@localhost:5432/nic_dj_registry"
$env:ADMIN_EMAIL="admin@votre-domaine.dj"
$env:ADMIN_PASSWORD="UN_MOT_DE_PASSE_LONG_ET_UNIQUE"
node scripts/create-admin.mjs
```

10. Démarrez le site :

```bash
npm run dev
```

Accès :
- Admin : http://localhost:3000/admin/login
- Demande registrar : http://localhost:3000/fr/registrars/application
- Signalement abus : http://localhost:3000/fr/report-abuse

## Variables d'environnement

- `DATABASE_URL` : chaîne de connexion PostgreSQL.
- `ADMIN_SESSION_SECRET` : secret aléatoire d'au moins 32 caractères.
- `ADMIN_SESSION_TTL_HOURS` : durée de session (défaut 8 heures).
- `DATABASE_SSL` : `true` uniquement si le serveur PostgreSQL exige TLS.

Générez le secret de session avec :
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Ne partagez jamais `.env.local`, ne commitez pas les mots de passe, et ne placez pas de secrets dans `NEXT_PUBLIC_*`.

## Fonctionnalités d'administration incluses

- Tableau de bord avec compteurs.
- Liste des demandes de registrar et changement de statut : nouvelle, en examen, approuvée, rejetée.
- Liste des signalements d'abus et changement de statut : nouveau, en examen, résolu, fermé.
- Journal d'audit des changements de statut.
- Contrôle d'accès par rôles : `super_admin`, `registry_manager`, `abuse_officer`, `content_manager` (les écrans/API de dossiers sont restreints selon le rôle).

## Limites et validation obligatoire avant production

1. Cette extension ne se connecte pas à CoCCA/EPP et ne modifie pas le moteur de recherche .dj existant. Le dépôt actuel utilise `REGISTRY_PROVIDER=mock`; les résultats simulés ne doivent pas être présentés comme une disponibilité réelle.
2. Le tableau de bord ne remplace pas un extranet registrar complet avec EPP. L'accès registrar, la gestion des domaines et les paiements doivent faire l'objet d'une intégration séparée après validation des interfaces et des habilitations.
3. Les contrats français et anglais fournis comportent des champs incomplets et des divergences de numérotation/rédaction. Les pages ajoutées sont marquées comme projets à valider. Ne publiez pas les tarifs, délais d'abus, adresses ou conditions comme définitifs sans validation juridique et opérationnelle.
4. L'adresse `abuse@djibtel.dj` apparaît dans le contrat français et anglais, mais doit être confirmée comme boîte opérationnelle avant publication.
5. Pour une installation exposée sur Internet, activez HTTPS, configurez la limitation de débit sur Nginx/WAF, sauvegardez PostgreSQL et faites auditer l'application. Le limiteur en mémoire du processus ne remplace pas un contrôle distribué.
6. La création de comptes supplémentaires, les rôles avancés, la gestion éditoriale des fichiers Markdown et les téléchargements sécurisés de documents sont des évolutions à ajouter après validation du flux initial.

## Vérifications après installation

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Si l'un de ces contrôles échoue, ne remplacez pas d'autres fichiers au hasard : copiez le message complet du terminal pour corriger précisément.
