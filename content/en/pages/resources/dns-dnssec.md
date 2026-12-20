---
title: "DNS & DNSSEC"
description: "Understand DNS and secure your .dj domain name with DNSSEC."
updated: 2026-12-20
order: 4
placeholder: true
---

This page brings together the information and material you need to set up DNS for a .dj domain name and protect it with DNSSEC. The .dj-specific values given here are placeholders and will be confirmed by the NIC Djibouti technical team.

## DNS in brief

DNS (Domain Name System) translates a readable name, such as `example.dj`, into the IP addresses computers use to connect. It works like a hierarchical directory:

1. the **root** knows the servers of each extension (`.dj`, `.fr`, `.com`…);
2. the **.dj registry**, run by NIC Djibouti, knows the name servers of each .dj domain;
3. the **domain's name servers**, chosen by the holder through their registrar, give the final addresses (website, email…).

## Setting up name servers

For a .dj name to work, your registrar declares its name servers to the registry. Placeholder requirements (to be confirmed):

- at least **two name servers**, preferably on different networks;
- the servers must answer authoritatively for the domain;
- if a server is named inside the domain itself (`ns1.example.dj`), its IP address (*glue record*) must be provided.

| Record | Purpose | Example |
|---|---|---|
| A / AAAA | IPv4 / IPv6 address of a name | `www.example.dj → 192.0.2.10` |
| MX | Mail server | `example.dj → mail.example.dj` |
| CNAME | Alias to another name | `blog.example.dj → example.github.io` |
| TXT | Free text (SPF, verification…) | `v=spf1 mx -all` |
| NS | Name servers of the domain | `ns1.registrar.dj` |

## DNSSEC: protecting DNS answers

DNSSEC adds **cryptographic signatures** to DNS answers. Validating resolvers can check that an answer comes from the right server and was not changed on the way. This protects users against cache poisoning and some fraudulent redirections.

### How it works

- Your domain's zone is signed with a **zone signing key** (ZSK), itself signed by a **key signing key** (KSK).
- A fingerprint of the KSK, the **DS record**, is published in the .dj zone through your registrar.
- The .dj zone is itself signed and linked to the root: this forms a **chain of trust** from the root down to your domain.

### Turning on DNSSEC for a .dj name

1. Check that your DNS host (or registrar) can sign the zone.
2. Turn on signing and get the DS record (or the DNSKEY).
3. Send the DS to your registrar, who publishes it in the .dj registry.
4. Check the result with a test tool (see below).

> Warning: when changing DNS host, remove or replace the DS record **before** changing name servers, or the domain will become unreachable for validating resolvers.

## Checking tools

- `dig example.dj NS`: show a domain's name servers.
- `dig +dnssec example.dj SOA`: check that signatures are present.
- [DNSViz](https://dnsviz.net/): visualise the DNSSEC chain of trust.
- [Zonemaster](https://zonemaster.net/): test a domain's DNS setup.

```
$ dig +short example.dj NS
ns1.registrar-example.dj.
ns2.registrar-example.dj.
```

## Material and training

NIC Djibouti runs DNS and DNSSEC workshops for registrars, operators and network administrators. Slides will be published on the [Downloads](/en/resources/downloads) page and upcoming sessions announced in the [news](/en/news).
