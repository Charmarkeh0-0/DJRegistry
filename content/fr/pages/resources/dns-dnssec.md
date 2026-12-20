---
title: "DNS & DNSSEC"
description: "Comprendre le DNS et sécuriser votre nom de domaine en .dj avec DNSSEC."
updated: 2026-12-20
order: 4
placeholder: true
---

Cette page rassemble les informations et supports utiles pour configurer le DNS d'un nom de domaine en .dj et le protéger avec DNSSEC. Les valeurs propres au .dj indiquées ici sont provisoires et seront confirmées par l'équipe technique du NIC Djibouti.

## Le DNS en bref

Le DNS (*Domain Name System*) traduit un nom lisible, comme `exemple.dj`, en adresses IP que les ordinateurs utilisent pour se connecter. Il fonctionne comme un annuaire hiérarchique :

1. la **racine** connaît les serveurs de chaque extension (`.dj`, `.fr`, `.com`…) ;
2. le **registre .dj**, géré par le NIC Djibouti, connaît les serveurs de noms de chaque domaine en .dj ;
3. les **serveurs de noms du domaine**, choisis par le titulaire via son registrar, donnent les adresses finales (site web, messagerie…).

## Configurer les serveurs de noms

Pour qu'un nom en .dj fonctionne, votre registrar déclare ses serveurs de noms auprès du registre. Exigences provisoires (à confirmer) :

- au moins **deux serveurs de noms**, de préférence sur des réseaux différents ;
- les serveurs doivent répondre avec autorité pour le domaine ;
- si un serveur porte un nom dans le domaine lui-même (`ns1.exemple.dj`), son adresse IP (*glue record*) doit être fournie.

| Enregistrement | Rôle | Exemple |
|---|---|---|
| A / AAAA | Adresse IPv4 / IPv6 d'un nom | `www.exemple.dj → 192.0.2.10` |
| MX | Serveur de messagerie | `exemple.dj → mail.exemple.dj` |
| CNAME | Alias vers un autre nom | `blog.exemple.dj → exemple.github.io` |
| TXT | Texte libre (SPF, vérification…) | `v=spf1 mx -all` |
| NS | Serveurs de noms du domaine | `ns1.registrar.dj` |

## DNSSEC : protéger les réponses DNS

DNSSEC ajoute des **signatures cryptographiques** aux réponses DNS. Les résolveurs qui valident DNSSEC peuvent ainsi vérifier qu'une réponse vient bien du bon serveur et n'a pas été modifiée en route. Cela protège les utilisateurs contre l'empoisonnement de cache et certaines redirections frauduleuses.

### Comment ça marche

- La zone de votre domaine est signée avec une **clé de signature de zone** (ZSK), elle-même signée par une **clé de signature de clé** (KSK).
- Une empreinte de la KSK, l'**enregistrement DS**, est publiée dans la zone .dj par l'intermédiaire de votre registrar.
- La zone .dj est elle-même signée et rattachée à la racine : on obtient une **chaîne de confiance** de la racine jusqu'à votre domaine.

### Activer DNSSEC sur un nom en .dj

1. Vérifiez que votre hébergeur DNS (ou votre registrar) sait signer la zone.
2. Activez la signature et récupérez l'enregistrement DS (ou la clé DNSKEY).
3. Transmettez le DS à votre registrar, qui le publie dans le registre .dj.
4. Contrôlez le résultat avec un outil de test (voir ci-dessous).

> Attention : en cas de changement d'hébergeur DNS, retirez ou remplacez l'enregistrement DS **avant** de changer de serveurs de noms, sinon le domaine deviendra inaccessible pour les résolveurs qui valident DNSSEC.

## Outils de vérification

- `dig exemple.dj NS` : afficher les serveurs de noms d'un domaine.
- `dig +dnssec exemple.dj SOA` : vérifier la présence de signatures.
- [DNSViz](https://dnsviz.net/) : visualiser la chaîne de confiance DNSSEC.
- [Zonemaster](https://zonemaster.net/) : tester la configuration DNS d'un domaine.

```
$ dig +short exemple.dj NS
ns1.registrar-exemple.dj.
ns2.registrar-exemple.dj.
```

## Supports et formations

Le NIC Djibouti organise des ateliers DNS et DNSSEC pour les registrars, les opérateurs et les administrateurs réseau. Les présentations seront publiées dans la page [Téléchargements](/fr/resources/downloads) et les prochaines sessions annoncées dans les [actualités](/fr/news).
