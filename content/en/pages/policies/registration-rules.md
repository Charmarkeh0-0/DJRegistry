---
title: "Registration rules and reserved names"
description: "Registration procedure, required data, the life cycle of a name and reserved names."
updated: 2026-12-27
order: 2
placeholder: true
---

This page summarises Articles 16 to 18 and 20 to 26 and Annexes B and C of the [.dj Registry Policy](/downloads/Registry-policy-dj_EN.pdf) (working draft, version 0.1). If there is any difference, the full document prevails.

## Registration procedure

1. The registrar checks that the name is available and collects the applicant's data.
2. The registry system checks the format, availability, the reserved names list and the registrar's account balance.
3. If these checks pass, the name is registered immediately.

Registration relies on the applicant's statements: the registry does not check its right to the name in advance. The applicant guarantees that its data is accurate, that to its knowledge the name does not infringe the rights of a third party, and that it will not be used for unlawful purposes.

During a **5-day grace period**, the registrar may cancel the registration; the name then becomes available again.

## Required data

| Data | Registrant | Administrative contact | Technical contact |
|---|---|---|---|
| Full name or company name | Required | Required | Required |
| Email address | Required | Required | Required |
| Telephone | Required | Required | Optional |
| Postal address and country | Required | Optional | Optional |

The registrant is the person who actually benefits from the name: a technical provider cannot register in place of its client. The registry may ask for supporting documents; without a satisfactory answer within 15 days, the name may be suspended.

## Reserved names

The registry keeps a list of reserved names. A reserved name can only be allocated to the legitimate body or with the registry's written authorisation; any refusal is reasoned.

| Category | Examples |
|---|---|
| State institutions | presidence.dj, gouvernement.dj, armee.dj |
| Local authorities and places | djibouti.dj, ali-sabieh.dj, tadjourah.dj, obock.dj |
| Emergency and public services | police.dj, pompiers.dj, urgence.dj |
| Technical names | nic.dj, whois.dj, rdap.dj, dns.dj |
| Codes that could serve as future zones | com.dj, gouv.dj, edu.dj, org.dj |

The full list is kept by the registry.

## Renewal and expiry

The registrar reminds the registrant of the expiry date at least 30 days and then 7 days before it. A name that is not renewed goes through the following stages (D = expiry date):

| Period | Status of the name | Possible action |
|---|---|---|
| D to D+7 | Expired, still active | Renewal at the normal price |
| D+8 to D+30 | Suspended, removed from the DNS | Renewal at the normal price |
| D+31 to D+60 | Redemption period | Restoration, with a specific fee |
| D+61 to D+65 | Pending deletion | None |
| D+66 | Deleted | Open to new registration by anyone |

## Change of registrant

A name may be assigned with the verifiable consent of the current and the new registrant. The change takes effect after 5 days unless the current registrant objects. The expiry date does not change.

## Transfer to another registrar

The registrant may change registrar at any time, except during the grace period or the redemption period, or if the name is locked. The current registrar gives it the **authorisation code within 5 days, free of charge**. The transfer completes after 5 days. An unpaid invoice or a commercial dispute does not justify an objection.

## Name servers and DNSSEC

A name is published in the .dj zone if it has **2 to 5 correctly configured name servers**. The registry accepts the DS records needed for DNSSEC (start date to be confirmed).

## Locking

The registry may lock a name during a dispute, on the decision of an authority, in case of suspected abuse, or at the registrant's request. A locked name cannot be transferred, deleted or modified; it can still be renewed.
