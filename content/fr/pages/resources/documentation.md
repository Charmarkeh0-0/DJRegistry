---
title: "Documentation"
description: "Guides, procédures et ressources techniques du registre national .dj."
updated: "2026-12-20"
order: 2
placeholder: false
---

# Centre de documentation NIC Djibouti

Bienvenue dans le centre de documentation du NIC Djibouti.

Cette rubrique rassemble les informations utiles aux titulaires de noms de domaine, aux bureaux d'enregistrement (registrars) et aux partenaires techniques pour comprendre et utiliser les services liés à l'extension nationale `.dj`.

![Infrastructure numérique et ressources Internet](/images/banners/resources.jpeg)

## Nos ressources documentaires

Retrouvez ci-dessous les principales catégories de documentation et leur utilité.

| Ressource | Description | Public concerné | Consulter |
|---|---|---|---|
| Guide d'enregistrement | Présentation des étapes générales pour demander un nom de domaine .dj. | Titulaires | [Voir les registrars](/fr/registrars) |
| Gestion des domaines | Informations générales sur la gestion, le renouvellement et le suivi d'un domaine. | Titulaires et registrars | [Obtenir un .dj](/fr/get-a-domain) |
| Documentation DNS | Présentation des enregistrements DNS et de leur rôle. | Administrateurs et techniciens | [DNS & DNSSEC](/fr/resources/dns-dnssec) |
| Sécurité DNSSEC | Principes de validation cryptographique et de sécurisation des données DNS. | Techniciens et registrars | [DNS & DNSSEC](/fr/resources/dns-dnssec) |
| Consultation WHOIS | Informations sur la consultation des données d'enregistrement accessibles. | Public et professionnels | [Rechercher un domaine](/fr/whois) |
| Questions fréquentes | Réponses aux questions courantes concernant les noms de domaine .dj. | Tous les utilisateurs | [Consulter la FAQ](/fr/resources/faq) |

## 1. Enregistrement d'un nom de domaine

L'enregistrement d'un nom de domaine en `.dj` s'effectue par l'intermédiaire d'un registrar proposant cette extension.

| Étape | Action |
|---|---|
| 1 | Choisir un nom de domaine. |
| 2 | Vérifier sa disponibilité. |
| 3 | Contacter un registrar accrédité. |
| 4 | Fournir les informations et justificatifs demandés. |
| 5 | Suivre la procédure de confirmation de l'enregistrement. |

Les conditions d'enregistrement et les tarifs doivent être confirmés auprès du registrar.

## 2. Documentation technique DNS

Le DNS (*Domain Name System*) permet de faire correspondre les noms de domaine aux informations techniques nécessaires pour accéder aux services Internet.

| Type d'enregistrement | Fonction |
|---|---|
| A | Associe un nom à une adresse IPv4. |
| AAAA | Associe un nom à une adresse IPv6. |
| CNAME | Crée un alias vers un autre nom de domaine. |
| MX | Indique les serveurs de messagerie. |
| NS | Indique les serveurs DNS faisant autorité. |
| TXT | Publie des informations textuelles utilisées notamment pour les vérifications et la messagerie. |

## 3. Sécurité et DNSSEC

DNSSEC (*Domain Name System Security Extensions*) apporte une validation cryptographique aux informations DNS. Il contribue à vérifier leur authenticité et leur intégrité.

| Élément | Rôle |
|---|---|
| DNSKEY | Contient les clés publiques DNSSEC d'une zone. |
| RRSIG | Contient les signatures cryptographiques des ensembles d'enregistrements DNS. |
| DS | Permet de relier une zone enfant à sa zone parente dans la chaîne de confiance. |
| NSEC / NSEC3 | Permet notamment de prouver l'absence de certains noms ou enregistrements. |

Une configuration DNSSEC doit être réalisée avec attention afin d'éviter les erreurs de validation.

## 4. Bonnes pratiques de gestion

| Recommandation | Objectif |
|---|---|
| Mettre à jour les coordonnées du titulaire | Faciliter les communications importantes. |
| Surveiller la date d'expiration | Éviter une interruption liée à l'expiration. |
| Protéger les accès au compte | Réduire les risques d'accès non autorisé. |
| Vérifier les paramètres DNS | Maintenir les services associés au domaine. |
| Conserver les informations d'enregistrement | Faciliter le suivi administratif. |

## 5. Ressources complémentaires

- [Liste des registrars](/fr/registrars)
- [Recherche WHOIS](/fr/whois)
- [Glossaire des noms de domaine et du DNS](/fr/resources/glossary)
- [Questions fréquentes](/fr/resources/faq)
- [Contact NIC Djibouti](/fr/contact)

---

**Note :** cette documentation présente des informations générales. Les procédures, tarifs et conditions officiels doivent être confirmés auprès du NIC Djibouti ou d'un registrar accrédité.
