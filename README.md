# The First $1,000 Playbook

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/competitions/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/muhamadyusufseptian6-lab/makefun-u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/competitions/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/muhamadyusufseptian6-lab/makefun-u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/competitions/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

One short plan, 811 characters, for making $1,000 in the first week with an AI agent — written for someone starting with no audience and no capital.

## The entry

> Day 1: pick one offer — a $275 AI booking page for independent gyms that answers class questions and books trial sessions by text. The agent finds 60 gyms on Google Maps with no online booking and builds one demo page on Google Sites. Start-up cost is $0: free agent tier, Gmail, Google Sites, Stripe links. First action today: list 20 gyms near you with no online booking. Day 2–3: it sends 60 short personal emails, each naming a class that gym actually runs. Expect 15 replies, 6 calls, 4 yeses; 2 say next month. Day 4–6: the agent builds each page in about 2 hours, the owner approves it by text, and you send a Stripe payment link before handing it over. Day 7: 4 × $275 = $1,100; Stripe takes 2.9% + 30¢ per payment, about $33, so $1,067 lands. The 2 who said next month are your first 2 sales next week.

## Why it works

- **One buyer, one offer, one price:** independent gyms, a $275 AI booking page, paid before handover — no vague "use AI to make money".
- **The arithmetic is shown, failures included:** 60 emails → 15 replies → 6 calls → 4 yeses, 2 say next month; $1,100 gross minus about $33 in Stripe fees leaves $1,067 — still over $1,000.
- **The agent does real work in every stage:** research (finds 60 gyms on Google Maps), outreach (60 personal emails), building (the demo and each page), delivery (Stripe payment links).
- **A first action for today:** list 20 gyms near you with no online booking — the reader can start before finishing the plan.
- **It ends on the repeatable loop:** the 2 who said next month are already next week's first 2 sales.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt`, and refuses to write anything outside the kit's 1–900 character gate.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Referral

make.fun referral code: `515temp1`
