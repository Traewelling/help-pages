---
title: "💰 Costs & Infrastructure"
---

Träwelling is run by the Träwelling Team in their spare time, and the work on it is unpaid. Servers, backups and domains
still cost money, though. On this page we lay open what we spend our money on.

Since our association was founded in spring 2026, we are able to accept financial contributions towards these costs. If
you would like to help, you can find more information
at [traewelling.org/support-us](https://traewelling.org/support-us). We are especially happy about standing orders, even
small ones: they give us planning security for our ongoing costs. This support is and remains voluntary: Träwelling
stays free of charge. Now and always.

### Costs at a glance

| Item                                                               | Provider | Costs per month |
|--------------------------------------------------------------------|----------|----------------:|
| [Database server (`kursbuch`)](#database-kursbuch)                 | netcup   |         37.28 € |
| [Web server (`maglev`)](#web-server-maglev)                        | netcup   |         13.89 € |
| [Administration server (`leitstelle`)](#administration-leitstelle) | netcup   |         11.94 € |
| [Monitoring server (`aufsicht`)](#monitoring-aufsicht)             | Hetzner  |          6.53 € |
| [Backup storage](#backups)                                         | Hetzner  |          3.81 € |
| [Domains](#domains) (prorated)                                     |          |          5.62 € |
| **Total**                                                          |          |     **79.07 €** |

All amounts are gross amounts, i.e. including VAT.

### Servers

We currently run four virtual servers: three at netcup and one at Hetzner.

#### Database (`kursbuch`)

This server runs Träwelling's database.

Provider: netcup

Costs: 37.28 € per month

#### Web server (`maglev`)

This server takes care of hosting traewelling.de and traewelling.org as well as the workers that process tasks in the
background.

Provider: netcup

Costs: 13.89 € per month

#### Administration (`leitstelle`)

The administration server hosts everything needed around Träwelling that is not the app itself:

- **Authentik**: single sign-on for our internal services
- **Zammad**: ticket system for support
- **Paperless-ngx**: document storage for board and association matters
- **Outline**: internal wiki
- **Synapse and Element**: our Matrix chat. Feel free to drop by our
  space [#space:traewelling.org](https://matrix.to/#/%23space:traewelling.org)
- **GoToSocial**: our current presence in the Fediverse. You can find us at [@traewelling@traewelling.org](https://social.traewelling.org/@traewelling)

Provider: netcup

Costs: 11.94 € per month

#### Monitoring (`aufsicht`)

Our monitoring server runs Grafana, among other things.

Provider: Hetzner

Costs: 6.53 € per month

Our publicly accessible Grafana dashboard is available [here](https://aufsicht.infra.traewelling.org/public-dashboards/25058c642d9146b9bfbcbb562737bc2d) (IPv6 only).

### Backups

We create our backups with [Borg](https://github.com/borgbackup/borg). They are stored at Hetzner, separate from the
servers that run traewelling.de.

Costs: 3.81 € per month

### Domains

| Domain                               | Costs per year |
|--------------------------------------|---------------:|
| traewelling.de                       |         5.00 € |
| träwelling.de (xn--trwelling-w2a.de) |         5.00 € |
| trwl.dev                             |        21.42 € |
| traewelling.org                      |        18.00 € |
| träwelling.org                       |        18.00 € |
| **Total**                            |    **67.42 €** |
