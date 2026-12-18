# Artist website continuation rules

- Latest user request: after reviewing the hosted site, the user said "güzel şimdi bunu githuba yükleyip sonra yayına". Upload the approved Korney & Eva version to its own GitHub repository and publish it. The complete 2026-09-18 snapshot contains 20 full songs and 20 excluded Shorts; metadata was retrieved with vidIQ.
- Work in this Korney project. The earlier multi-site bundles are older checkpoints. The user added fbfeyzi-beep/korney-yeva-website to GitHub access and write permission is now verified. Preserve existing GitHub history and push only this artist's files. Do not reopen the declined browser sign-in flow.
- This is an isolated derivative template. Never push to the original Samir & Leyla main branch, alter its Vercel project, or change DNS unless the user explicitly requests that action.
- Start with PROJE_DURUMU.md and the selected artist's artist.json/songs.json.
- Preserve each artist's exact identity, names, images, lyrics credit "ag", and official links. Never substitute another artist's assets.
- Do not invent URLs, domains, release dates, durations, biographies, endorsements, or engagement numbers.
- Ukrainian site: no "Sponsored by IVINSIDIA".
- Keep source photographs unchanged; do not re-encode originals merely to use them.
- Keep draft artists unapproved and noindex. Korney & Eva now has explicit user publication approval; preview builds still stay noindex. noindex is not authentication.
- Run npm test and the selected build. Run scripts/smoke.mjs after building that artist.
- Before production, complete real browser desktop/mobile checks and verify actual channel links.
- Browser QA remains pending in this checkpoint.
- Do not interpret provisional language/theme choices as final user approval.
- Do not overwrite exported project directories; use an explicitly chosen new destination or work in the existing export after inspecting it.
- This repository requires no paid API credentials.
