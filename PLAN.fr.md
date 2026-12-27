# Site web du registre .dj — Plan de projet

> **Langue :** Français · [English version](PLAN.en.md)
>
> Document évolutif. Toute modification doit être reportée dans `PLAN.en.md` dans la même pull request.

## Sommaire

1. [Vision et objectifs](#1-vision-et-objectifs)
2. [Analyse comparative](#2-analyse-comparative)
3. [Périmètre](#3-périmètre)
4. [Arborescence](#4-arborescence)
5. [Architecture et pile technique](#5-architecture-et-pile-technique)
6. [Chantiers](#6-chantiers)
7. [Phases](#7-phases)
8. [Épopées](#8-épopées)
9. [Collaboration](#9-collaboration)
10. [Exigences non fonctionnelles](#10-exigences-non-fonctionnelles)
11. [Risques et questions ouvertes](#11-risques-et-questions-ouvertes)
12. [Glossaire](#12-glossaire)

---

## 1. Vision et objectifs

Djibouti Telecom gère le ccTLD **.dj** mais, contrairement à [cctld.sn](https://www.cctld.sn/) ou [afnic.fr](https://www.afnic.fr/en/), ne dispose pas de site public de registre. Ce projet en crée un : la référence officielle du .dj.

Le site doit permettre de :

- vérifier la **disponibilité d'un nom en .dj** ;
- **consulter** un nom enregistré (WHOIS/RDAP) ;
- trouver un **registrar accrédité** et savoir comment le devenir ;
- lire les **politiques** (charte de nommage, litiges, protection des données) ;
- suivre les **actualités**, lire la FAQ et la documentation.

Il doit être **bilingue (FR/EN)**, accessible, rapide, sécurisé et maintenable pendant des années par une petite équipe.

**Publics :** grand public et entreprises, registrars, titulaires de droits et juristes, État et organismes internationaux (ICANN, IANA, AfTLD), presse.

---

## 2. Analyse comparative

À revérifier en Phase 0.

| Fonctionnalité | cctld.sn | afnic.fr | .dj | Phase |
|---|---|---|---|---|
| Recherche de disponibilité | ✅ | ✅ | ✅ | 1 (simulée) → 3 (réelle) |
| Recherche WHOIS / RDAP | ✅ | ✅ | ✅ | 1 (simulée) → 3 (réelle) |
| Annuaire des registrars + accréditation | ✅ | ✅ | ✅ | 1 |
| Politiques, litiges | ✅ | ✅ | ✅ | 1 |
| Actualités, FAQ, documentation | ✅ | ✅ | ✅ | 1 |
| Multilingue | FR | FR/EN | FR/EN | 1 |
| Pages DNSSEC / techniques | ✅ | ✅ | ✅ | 2 |
| Statistiques | partiel | ✅ | ✅ | 3 |
| Extranet registrars, lettre d'information | ✅ | ✅ | plus tard | 4 |

---

## 3. Périmètre

**Inclus :** le site public bilingue, la recherche de disponibilité et la recherche WHOIS/RDAP (sur un registre simulé en attendant CoCCA), un script de déploiement vers le serveur de Djibouti Telecom, la CI et la supervision.

**Exclu pour l'instant :** le back-end du registre (**CoCCA**, exploité séparément), EPP, l'exploitation DNS/DNSSEC, l'extranet registrars, le paiement en ligne, les autres langues (la conception doit permettre d'ajouter l'arabe plus tard, y compris l'écriture de droite à gauche).

---

## 4. Arborescence

```
/ (fr | en)
├── Accueil              Barre de recherche, messages clés, dernières actualités
├── Recherche de domaine Disponibilité + suggestions + lien vers les registrars
├── WHOIS / RDAP         Formulaire, résultats, anti-abus
├── Obtenir un .dj       Fonctionnement · Extensions .dj · Renouvellement & transfert
├── Registrars           Espace registrar · Annuaire · Devenir registrar
├── Ressources & Politiques  Une seule page d'accueil :
│     Politiques         Charte de nommage · Règles d'enregistrement & noms réservés
│                        · Résolution des litiges · Protection des données · CGU
│                        · Lutte contre les abus · Utilisation acceptable
│     Ressources         FAQ · Documentation · Glossaire · DNS & DNSSEC · Téléchargements
├── Actualités           Liste, articles, RSS
├── Statistiques         (Phase 3)
├── À propos             Le domaine .dj, gouvernance, partenaires
├── Contact
├── Connexion            Connexion registrar (formulaire seul, branché en Phase 4)
└── Mentions légales · Confidentialité · Accessibilité
```

---

## 5. Architecture et pile technique

| Couche | Choix | Pourquoi |
|---|---|---|
| Langage | **TypeScript** | Un seul langage typé pour tout le projet |
| Framework | **Next.js** (App Router) | Pages pré-générées (rapide, SEO), petite partie serveur pour recherche/WHOIS, routage i18n intégré (`/fr`, `/en`) |
| Contenu | **Markdown + JSON/YAML** dans `content/` | Versionné et relu comme le code |
| Styles | **Tailwind CSS** + composants internes | Charte NIC .dj appliquée de façon cohérente ([guide de marque](docs/design/brand.md)) |
| Tests | **Vitest**, **Playwright**, **axe** | Unitaires, bout en bout, accessibilité |
| Déploiement | **Script de déploiement** (build, copie, redémarrage) + **Nginx** (TLS, limitation de débit) | Simple, aucun outil supplémentaire sur le serveur |
| CI | **GitHub Actions** | Lint, types, tests, build à chaque pull request |

Les choix définitifs sont consignés sous forme d'ADR dans `docs/adr/`. Le script de déploiement (`scripts/deploy.sh`, à écrire) prend le serveur cible en paramètre. En attendant, un serveur de test cPanel (**dgstest.dj**, HTTPS) héberge le site : `npm run package:cpanel` produit un zip à téléverser ([runbook](docs/runbooks/deploy-cpanel.md)).

```
Internet → Nginx (TLS, limitation de débit) → Next.js (Node.js)
                                               ├── pages générées depuis content/
                                               └── /api/search, /api/whois
                                                        │
                                                 RegistryProvider
                                                 ├── MockProvider  (maintenant)
                                                 └── CoccaProvider (Phase 3) → CoCCA
```

**Règle clé — adaptateur registre :** les pages n'appellent jamais le registre directement. Tout passe par une interface unique :

```ts
interface RegistryProvider {
  checkAvailability(name: string): Promise<AvailabilityResult>;
  lookupDomain(name: string): Promise<DomainRecord | null>; // format RDAP
  getStatistics?(): Promise<RegistryStats>;                 // Phase 3
}
```

Le fournisseur est choisi via `REGISTRY_PROVIDER=mock|cocca`. La validation des noms de domaine est centralisée dans un module partagé et testé.

**Organisation du dépôt :**

```
content/{fr,en}/   content/data/   public/
src/app/[locale]/  src/app/api/    src/components/
src/lib/registry/  src/lib/domain/ src/i18n/
tests/  scripts/  nginx/  docs/adr/  docs/runbooks/  .github/
```

---

## 6. Chantiers

Chaque chantier (WS) a un responsable.

| ID | Chantier | Responsable | Livrables |
|---|---|---|---|
| WS1 | DevOps | _À définir_ | Dépôt, CI, script de déploiement, configuration du serveur (Nginx, TLS), supervision |
| WS2 | Design & UX | _À définir_ | Wireframes, maquettes, charte NIC .dj, composants, accessibilité |
| WS3 | Front-end & i18n | _À définir_ | Pages, FR/EN, SEO |
| WS4 | Structure du contenu | _À définir_ | Format de `content/`, validation, contrôle de complétude FR/EN, guide de contribution |
| WS5 | Services registre | _À définir_ | Adaptateur, mock, recherche & WHOIS, anti-abus, intégration CoCCA |
| WS6 | Contenu & juridique | _À définir (non-dev)_ | Politiques avec le juridique DT, textes, traductions, données registrars |
| WS7 | Sécurité & qualité | _À définir_ | En-têtes de sécurité, audits, tests e2e/accessibilité |

**Répartition suggérée :**

| Équipe | Personne A | Personne B | Personne C | Personne D |
|---|---|---|---|---|
| 2 | WS1, WS4, WS5, WS7 | WS2, WS3 | | |
| 3 | WS1, WS7 | WS4, WS5 | WS2, WS3 | |
| 4 | WS1, WS7 | WS5 | WS4 | WS2, WS3 |

Le WS6 doit être porté hors de l'équipe de développement (communication/juridique) et démarrer dès la Phase 0 : le contenu est souvent le goulot d'étranglement. L'équipe contenu rédige les textes ; les développeurs les intègrent via pull request.

---

## 7. Phases

Pas de dates. Tailles : **S** ≈ quelques semaines, **M** ≈ 1 à 2 mois, **L** ≈ plus de 2 mois.

> **État actuel (2026-12-20) : Phase 1 en cours — le site fonctionne en local et sur le serveur de test dgstest.dj ; la plupart des textes sont encore provisoires ([inventaire du contenu](docs/content-inventory.md)).** La Phase 0 n'attend plus que la vérification de l'analyse comparative, la protection de branche et les responsables du contenu. Détail par épopée dans la colonne Statut du §8.

**Phase 0 — Mise en place (S)** — 🟡 en cours
Dépôt, modèles, CI sur une application vide ; premiers ADR ; guide de marque NIC .dj ; wireframes ; infrastructure demandée à la DSI ; inventaire du contenu lancé avec le juridique.
*Terminée quand :* la CI tourne, les wireframes sont validés, l'infra est demandée, les responsables du contenu sont nommés.

*Avancement :*
- ✅ Dépôt, conventions, modèles ([CONTRIBUTING.md](CONTRIBUTING.md)), CODEOWNERS (responsables fictifs à remplacer).
- ✅ ADR 0001 à 0005 ([docs/adr/](docs/adr/)).
- ✅ Workflow CI (lint, types, tests, build) ; vérifier qu'il s'exécute sur GitHub (onglet Actions). Protection de branche encore à configurer : un push direct sur `main` a cassé le build une fois (2026-12-20).
- ✅ Wireframes validés ([docs/design/wireframes.md](docs/design/wireframes.md)).
- 🟡 Guide de marque, user stories et analyse comparative rédigés ([docs/design/](docs/design/)). Analyse comparative à vérifier sur les sites ; versions SVG du logo nécessaires.
- ✅ Serveur prêt chez Djibouti Telecom (le déploiement viendra plus tard, en Phase 2). Serveur de test cPanel dgstest.dj en service.
- 🟡 Inventaire du contenu rédigé ([docs/content-inventory.md](docs/content-inventory.md)) : 12 pages à rédiger, 10 brouillons à confirmer, des documents à produire. Responsables du contenu et contact juridique encore à nommer.

**Phase 1 — MVP (L)** — 🟡 en cours
Squelette Next.js FR/EN ; design system ; structure de `content/` ; adaptateur registre + mock ; recherche de disponibilité ; WHOIS/RDAP avec limitation de débit et captcha ; annuaire des registrars ; politiques, FAQ, actualités, à propos, contact, pages légales.
*Terminée quand :* toutes les pages existent en FR et EN et fonctionnent en local, la recherche et le WHOIS fonctionnent avec le mock, les tests passent.

*Avancement :*
- ✅ Toutes les pages de l'arborescence (§4) existent en FR et EN, sauf Statistiques (Phase 3). Politiques et ressources partagent une même page d'accueil.
- ✅ Brouillons rédigés à partir du contrat registre-registrar et de registres comparables : abus, utilisation acceptable, renouvellement & transfert, devenir registrar, DNS & DNSSEC, téléchargements. Glossaire et documentation rédigés. Les points à confirmer figurent dans l'inventaire du contenu.
- ✅ Design : bandeaux photo, accueil avec animation réseau, carte de Djibouti dans le pied de page, logo Djibouti Telecom, logos des partenaires, espace registrar et page de connexion (formulaire seul).
- ✅ La recherche de domaine et le WHOIS fonctionnent avec le registre simulé (essayez `example.dj`, `boutique.dj`, `nic.dj`), aussi en JSON via `/api/search` et `/api/whois`.
- ✅ Le contenu de `content/` est vérifié par des tests : mêmes fichiers en FR et EN, en-têtes valides, liste des registrars valide.
- ✅ 43 tests unitaires ; lint, types et build passent.
- ⬜ Reste à faire : captcha et limitation de débit (E-14), flux RSS (E-17), envoi par e-mail des messages du formulaire de contact (E-18 ; le formulaire et ses contrôles existent), polices auto-hébergées et logo SVG (E-10), tests bout en bout et d'accessibilité (E-20).

**Phase 2 — Mise en ligne (M)**
Audits sécurité, accessibilité (WCAG 2.1 AA), performance et SEO ; script de déploiement et configuration du serveur, supervision, runbooks ; pages DNSSEC/techniques ; contenu validé par le juridique ; guide de contribution.
*Terminée quand :* la production est en ligne en HTTPS, les constats d'audit sont traités, le site est déployé avec le script, documenté dans un runbook.

**Phase 3 — Intégration CoCCA (M)**
Accès et environnement de test CoCCA ; `CoccaProvider` avec tests de contrat ; cache et gestion des pannes du registre ; page de statistiques.
*Terminée quand :* les résultats réels sont en production et une panne du registre ne casse pas le site.

**Phase 4 — Évolutions**
Extranet registrars, lettre d'information, version arabe, documentation d'API publique, statistiques en open data.

---

## 8. Épopées

Chaque épopée devient un jalon ou une issue parente sur GitHub. Les identifiants ne sont jamais réutilisés. Statut : ✅ terminé · 🟡 en cours · ⬜ à faire.

| ID | Épopée | WS | Phase | Statut |
|---|---|---|---|---|
| E-01 | Dépôt, conventions, modèles, CODEOWNERS | WS1 | 0 | ✅ |
| E-02 | Premiers ADR | WS1 | 0 | ✅ |
| E-03 | Pipeline CI | WS1 | 0 | ✅ |
| E-04 | Analyse comparative & user stories | WS2 | 0 | 🟡 |
| E-05 | Wireframes & maquettes | WS2 | 0 | ✅ |
| E-06 | Demande d'infrastructure (DSI DT) | WS1 | 0 | ✅ |
| E-07 | Inventaire du contenu | WS6 | 0 | 🟡 |
| E-08 | Squelette applicatif (Next.js) | WS1, WS3 | 1 | ✅ |
| E-09 | Internationalisation FR/EN | WS3 | 1 | ✅ |
| E-10 | Design system & mise en page | WS2, WS3 | 1 | 🟡 |
| E-11 | Structure & validation du contenu | WS4 | 1 | ✅ |
| E-12 | Adaptateur registre, mock, validation des noms | WS5 | 1 | ✅ |
| E-13 | Recherche de disponibilité | WS5, WS3 | 1 | ✅ |
| E-14 | WHOIS/RDAP + anti-abus | WS5, WS3 | 1 | 🟡 |
| E-15 | Annuaire des registrars & accréditation | WS3, WS6 | 1 | ✅ |
| E-16 | Politiques, FAQ, documentation | WS3, WS6 | 1 | ✅ |
| E-17 | Actualités & RSS | WS3 | 1 | 🟡 |
| E-18 | À propos, contact, pages légales | WS3, WS6 | 1 | 🟡 |
| E-19 | Script de déploiement & configuration du serveur | WS1 | 2 | 🟡 (paquet de test cPanel fait) |
| E-20 | Tests e2e & accessibilité | WS7 | 1 | ⬜ |
| E-21 | Audit de sécurité | WS7 | 2 | ⬜ |
| E-22 | Performance & SEO | WS3, WS7 | 2 | ⬜ |
| E-23 | Production, supervision, runbooks | WS1 | 2 | ⬜ |
| E-24 | Guide de contribution | WS4, WS6 | 2 | ⬜ |
| E-25 | Validation du contenu & des traductions | WS6 | 2 | ⬜ |
| E-26 | Mise en ligne | tous | 2 | ⬜ |
| E-27 | CoccaProvider & tests de contrat | WS5 | 3 | ⬜ |
| E-28 | Cache & gestion des pannes | WS5 | 3 | ⬜ |
| E-29 | Page de statistiques | WS5, WS3 | 3 | ⬜ |
| E-30 | Priorisation de la Phase 4 | tous | 4 | ⬜ |

**Étiquettes :** `ws:1`…`ws:7`, `phase:0`…`phase:4`, `type:feature|bug|chore|docs|adr|content`, `priority:high|medium|low`, `blocked`.

---

## 9. Collaboration

- **Branches :** `main` toujours déployable ; branches courtes du type `feat/E-13-domain-search`.
- **Pull requests :** obligatoires, une relecture approuvée, CI au vert, liées à une issue.
- **Commits :** [Conventional Commits](https://www.conventionalcommits.org/).
- **Propriété :** `CODEOWNERS` associe les dossiers aux responsables de chantier.
- **Décisions :** les choix importants font l'objet d'un ADR (`docs/adr/`).
- **Rythme :** point hebdomadaire ; tableau GitHub Project (Backlog → En cours → Relecture → Terminé).
- **Langues :** code, commits et issues en anglais ; contenu du site en FR et EN ; les deux fichiers PLAN restent synchronisés.

---

## 10. Exigences non fonctionnelles

- **Bilingue :** chaque page en FR et EN, le sélecteur de langue conserve la page courante, `hreflang`.
- **Accessibilité :** WCAG 2.1 AA, vérifiée automatiquement en CI.
- **Performance :** Lighthouse ≥ 90 sur les pages clés ; utilisable sur connexion mobile lente.
- **Sécurité :** HTTPS uniquement, HSTS, CSP, analyse des dépendances, 2FA sur GitHub, aucun secret dans le dépôt.
- **Vie privée :** données personnelles masquées par défaut dans le WHOIS ; mesure d'audience auto-hébergée le cas échéant.
- **Anti-abus :** limitation de débit et captcha sur la recherche et le WHOIS.
- **Disponibilité :** ≥ 99,5 % par mois ; miroir Git sur l'infrastructure DT ; script de déploiement relancé et testé chaque trimestre.

---

## 11. Risques et questions ouvertes

| Risque | Atténuation |
|---|---|
| Calendrier et accès à l'API CoCCA inconnus | Adaptateur + mock ; valider l'interface tôt |
| Textes juridiques longs à rédiger et valider | Démarrer le WS6 en Phase 0, nommer un contact juridique |
| Petite équipe, départs possibles | ADR, README, runbooks, relectures de code |
| Documents confidentiels poussés sur Git (contrats signés, tarifs) | `docs/legal/*.pdf` ignorés par Git ; modèles publics sans tarifs ; purger les anciennes copies de l'historique Git |
| Push directs sur `main` qui cassent le site | Protection de branche, pull requests avec CI au vert |
| Délais de mise à disposition de l'infrastructure | Demande dès la Phase 0 |
| Capacité de traduction | Contrôle de complétude FR/EN en CI |
| Aspiration du WHOIS | Limitation de débit, captcha, minimisation des données |

**À décider en Phase 0 :**

1. ~~Domaine du site ?~~ Décidé : **`nic.dj`**, sous la marque **NIC .dj**.
2. ~~Zones de second niveau ?~~ Projet de politique du registre : uniquement `nom.dj` ; com.dj, org.dj, edu.dj et gouv.dj sont réservés comme zones futures.
3. Les tarifs sont-ils publiés ou fixés uniquement par les registrars ?
4. Que montrent la recherche et le WHOIS en production avant CoCCA : mock, « bientôt disponible » ou lien vers les registrars ?
5. Qui valide le contenu ?
6. La loi djiboutienne sur la protection des données encadre-t-elle l'affichage WHOIS ?
7. Contacts officiels pour les registrars, les abus et la presse ?
8. ~~Période de grâce, délai de transfert, délais des abus et des recours ?~~ Fixés par le projet de politique du registre v0.1 (`docs/legal/`) ; à confirmer à son adoption.
9. DNSSEC est-il obligatoire pour les registrars ?

---

## 12. Glossaire

| Terme | Signification |
|---|---|
| ccTLD | Domaine de premier niveau national (`.dj`, `.sn`, `.fr`) |
| Registre | Organisme qui gère un TLD et ses noms enregistrés (ici : Djibouti Telecom) |
| Registrar | Société accréditée qui vend des noms de domaine au public |
| Titulaire | Détenteur d'un nom de domaine |
| EPP | Protocole utilisé par les registrars pour gérer les noms auprès du registre |
| WHOIS / RDAP | Protocoles de consultation des données d'enregistrement (RDAP est la version moderne en JSON) |
| DNSSEC | Signature cryptographique des données DNS |
| CoCCA | Logiciel de registre retenu comme back-end du .dj |
| ADR | Architecture Decision Record — courte note expliquant une décision technique |
