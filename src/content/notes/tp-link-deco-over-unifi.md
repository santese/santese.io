---
title: Why I chose TP-Link Deco over UniFi for my home Wi-Fi
description: I kept my UniFi Dream Machine Pro and swapped the access points for a three-pack of TP-Link Deco BE23 units—because UniFi Wi-Fi 7 cost more than my home network actually needed.
publishedAt: 2026-11-27
tags: [homelab, networking, wifi]
---

I've run UniFi at home for a while: a Dream Machine Pro at the core and a couple of aging UniFi AC Pro access points handling wireless. When it was time to upgrade, staying in the UniFi ecosystem was the obvious move.

Instead, I bought a three-pack of TP-Link Deco BE23 dual-band Wi-Fi 7 units.

## Why I didn't stick with UniFi

Mostly cost. My house is spread across multiple levels with Cat5e already in the walls, and blanketing it with UniFi Wi-Fi 7 access points would have cost significantly more than I wanted to spend.

I still like UniFi, but I hit a point where I had to ask what the extra money was actually buying me. I wanted fast, reliable coverage across every floor—not enterprise wireless features I'd configure once and never touch again.

## Why the Deco BE23

The BE23 hit the practical requirements without the ecosystem tax:

- **Wi-Fi 7** on 2.4 GHz and 5 GHz
- **Two 2.5 GbE ports** per unit
- **Wired Ethernet backhaul**, letting me use the existing Cat5e runs instead of relying on a wireless mesh link
- **Access point mode**, so they stay out of the way of my router
- **No PoE required**, which avoids buying a PoE switch or cluttering the rack with injectors since the UDM Pro doesn't have built-in PoE
- **Sensible pricing** for a three-pack

The main omission is a 6 GHz band. At this price—and for the throughput I was actually chasing—I'm fine living without it.

## Keeping the Dream Machine Pro

The Dream Machine Pro still runs the show for routing, firewall rules, DHCP, and the rest of the core network. The Deco units sit behind it in access point mode and just push packets.

The real trade-off is giving up the single pane of glass. I lose unified wireless management, deep client telemetry, and fine-grained radio tuning inside the UniFi console. At work, that visibility matters. At home, I don't miss it.

## How it performs

I'm seeing around 1 Gbps down over Wi-Fi. Faster, more capable access points exist, but gigabit wireless is already where I wanted to be. Spending twice as much to chase synthetic benchmarks didn't make sense—I'd rather put that budget into parts of the homelab where I'll actually feel the upgrade.

## Final thoughts

When you work in IT, it's easy to over-engineer your home network out of habit. I like having full control, and I have no plans to pull the Dream Machine Pro out of the rack. But for Wi-Fi, the simpler, cheaper option was enough—and I'm happy running two vendors to get it.
