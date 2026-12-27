---
title: "Règles d'enregistrement et noms réservés"
description: "Procédure d'enregistrement, données demandées, cycle de vie d'un nom et noms réservés."
updated: 2026-12-27
order: 2
placeholder: true
---

Cette page résume les articles 16 à 18 et 20 à 26 ainsi que les annexes B et C de la [Politique du registre .dj](/downloads/Politique-registre-dj_FR.pdf) (projet de travail, version 0.1). En cas de différence, le document complet fait foi.

## Procédure d'enregistrement

1. Le bureau d'enregistrement vérifie que le nom est disponible et recueille les données du demandeur.
2. Le système du registre contrôle le format, la disponibilité, la liste des noms réservés et le solde du compte du bureau d'enregistrement.
3. Si ces contrôles sont satisfaits, le nom est enregistré immédiatement.

L'enregistrement repose sur les déclarations du demandeur : le registre ne vérifie pas au préalable son droit sur le nom. Le demandeur garantit que ses données sont exactes, que le nom ne porte pas atteinte, à sa connaissance, aux droits d'un tiers, et qu'il ne sera pas utilisé à des fins illicites.

Pendant une **période de grâce de 5 jours**, le bureau d'enregistrement peut annuler l'enregistrement ; le nom redevient alors disponible.

## Données demandées

| Donnée | Titulaire | Contact administratif | Contact technique |
|---|---|---|---|
| Nom complet ou dénomination sociale | Obligatoire | Obligatoire | Obligatoire |
| Adresse électronique | Obligatoire | Obligatoire | Obligatoire |
| Téléphone | Obligatoire | Obligatoire | Facultatif |
| Adresse postale et pays | Obligatoire | Facultatif | Facultatif |

Le titulaire est la personne qui bénéficie réellement du nom : un prestataire technique ne peut pas s'inscrire à la place de son client. Le registre peut demander un justificatif ; sans réponse satisfaisante sous 15 jours, le nom peut être suspendu.

## Noms réservés

Le registre tient une liste de noms réservés. Un nom réservé ne peut être attribué qu'à l'organisme légitime ou sur autorisation écrite du registre ; tout refus est motivé.

| Catégorie | Exemples |
|---|---|
| Institutions de l'État | presidence.dj, gouvernement.dj, armee.dj |
| Collectivités et lieux | djibouti.dj, ali-sabieh.dj, tadjourah.dj, obock.dj |
| Services d'urgence et services publics | police.dj, pompiers.dj, urgence.dj |
| Noms techniques | nic.dj, whois.dj, rdap.dj, dns.dj |
| Codes pouvant servir de zones futures | com.dj, gouv.dj, edu.dj, org.dj |

La liste complète est tenue par le registre.

## Renouvellement et expiration

Le bureau d'enregistrement rappelle l'échéance au titulaire au moins 30 jours puis 7 jours avant l'expiration. Un nom non renouvelé suit les étapes suivantes (J = date d'expiration) :

| Période | État du nom | Action possible |
|---|---|---|
| J à J+7 | Expiré, encore actif | Renouvellement au tarif normal |
| J+8 à J+30 | Suspendu, retiré du DNS | Renouvellement au tarif normal |
| J+31 à J+60 | Période de rédemption | Restauration, avec des frais spécifiques |
| J+61 à J+65 | En attente de suppression | Aucune |
| J+66 | Supprimé | Nouvel enregistrement ouvert à tous |

## Changement de titulaire

Un nom peut être cédé avec l'accord vérifiable de l'ancien et du nouveau titulaire. Le changement prend effet après 5 jours, sauf opposition du titulaire actuel. L'échéance du nom ne change pas.

## Transfert vers un autre bureau d'enregistrement

Le titulaire peut changer de bureau d'enregistrement à tout moment, sauf pendant la période de grâce, la période de rédemption ou si le nom est verrouillé. Le bureau actuel lui remet le **code d'autorisation sous 5 jours, sans frais**. Le transfert s'achève après 5 jours. Une facture impayée ou un litige commercial ne justifie pas une opposition.

## Serveurs de noms et DNSSEC

Un nom est publié dans la zone .dj s'il dispose de **2 à 5 serveurs de noms** correctement configurés. Le registre accepte les enregistrements DS nécessaires à DNSSEC (date d'ouverture à confirmer).

## Verrouillage

Le registre peut verrouiller un nom pendant un litige, sur décision d'une autorité, en cas d'abus présumé ou à la demande du titulaire. Un nom verrouillé ne peut être ni transféré, ni supprimé, ni modifié ; son renouvellement reste possible.
