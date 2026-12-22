# SEO keyword map

Collected December 2026 from Bing and DuckDuckGo autocomplete plus US search results.
These are real search phrases. Autocomplete does not give search volume or difficulty, so
none is listed. Once the site is live, Search Console will show real impressions and clicks.

Each page has one primary keyword, so the guides do not compete with each other.

| Page | Primary keyword | Also covered |
|---|---|---|
| `/` | play juwa online, game vault online | winly777, juwa 777, juwa 2.0 |
| `/blog/juwa-777/` | juwa 777 login | juwa online casino, juwa 777 online play, juwa 777 no download, juwa 777 download for pc / ios, juwa sign up bonus, juwa free credits |
| `/blog/juwa-2-0/` | juwa 2.0 online login | juwa 2.0 sign up, juwa 2.0 download, juwa 2.0 for pc, juwa 2 backend, juwa 2.0 777 |
| `/blog/game-vault-999/` | game vault 999 online | game vault login, game vault 777, play game vault online no download, game vault on pc, game vault free play |
| `/blog/fire-kirin/` | fire kirin online | fire kirin login, fire kirin xyz, fire kirin 777, fire kirin fish game, jump screen, server busy, fire kirin free play |
| `/blog/orion-stars/` | orion stars online | orion stars login, orion stars casino, orion stars sign up bonus, orion stars vip, play online no download |
| `/blog/milky-way-777/` | milky way 777 online casino | milky way casino login, milky way casino no deposit bonus code, milky way casino app |
| `/blog/las-vegas-sweeps/` | vegas sweeps 777 | vegas sweeps login, vegas sweeps download, las vegas sweeps, is vegas sweeps legit |
| `/blog/cash-frenzy/` | cash frenzy casino | cash frenzy free coins today, cash frenzy real money, is cash frenzy legit, cash frenzy 777 |
| `/blog/juwa-777-vs-juwa-2/` | juwa 777 vs juwa 2.0 | games like juwa |
| `/blog/fish-table-games/` | how to play fish table games online | fish table game tips, fish tables free play |

## Skipped on purpose

- "admin login" and "backend login" as targets: those searchers are agents, not players.
- "apk no verification", "free money", "credit generator": these lead to scams and malware.

## Adding a guide

1. Add `src/content/blog/<slug>.md`, copying the header block of an existing guide.
2. Add a line for it to `COVERS` in `scripts/make-images.py` and run `python scripts/make-images.py`.
3. Run `npm run build`. The page, sitemap entry and schema are created for you.
