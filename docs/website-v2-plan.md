# Website v2 Upgrade Plan — hastimal.github.io

> **Status**: Proposal / Awaiting Approval (no website code or deployment modified)  
> **Repository**: `https://github.com/hastimal/hastimal.github.io`  
> **Branch**: `main` (clean working tree as of audit)  
> **Source of Truth**: `Hastimal - Working Sheet Evidence.xlsx` (32 tabs reviewed)

---

## 1. Current Architecture Audit

- **Framework**: Astro `^4.0.0` static site (`package.json`), configured for `https://hastimal.github.io` (`astro.config.mjs`).
- **Hosting & CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`) — Node 20, `npm ci && npm run build`, deployed to GitHub Pages via `actions/deploy-pages@v4`.
- **Styling & Layout**:
  - `src/layouts/BaseLayout.astro`: Sticky left sidebar + main content column, terminal-inspired dark theme (`#050505` background, `#131313` cards, blue/teal/amber/purple/green accents), Cal.com 15-min booking embed, Kit newsletter embed, GitHub fork ribbon.
  - `src/layouts/BlogPost.astro`: Article layout with cover image, tag pills, auto-generated sticky table of contents (`IntersectionObserver`), and `Inter` body typography.
  - `src/styles/global.css`: 330 lines of handcrafted CSS variables and layout rules.
- **Existing Routes (ALL to be preserved)**:
  - `/` — Home
  - `/about/` — About
  - `/expertise/` — Expertise
  - `/blog/` (+ `/blog/building-rag-pipeline-vertex-ai/`, `/blog/geo-vs-seo-answer-engines/`)
  - `/talks/` — Talks (manual entries + Sessionize embed)
  - `/research/` — Research
  - `/projects/` — Projects
  - `/writing/` — Writing (books + external articles)
  - `/contributions/` — Contributions (written press & profiles)
  - `/community/` — Community
  - `/credentials/` — Credentials

---

## 2. Gap Analysis: Current Website vs. Evidence Workbook

| Area | Current Site | Evidence Workbook | Gap / Opportunity |
|---|---|---|---|
| **Identity / Hero** | "Google Cloud × Agentic AI × Data × Research" (Coozmoo/RankRabbit buried in footnote) | AI entrepreneur (Co-founder, RankRabbit AI & Coozmoo), researcher, inventor (2 patents), author (2 BPB books), international speaker (40+ talks), OSS contributor (`google/adk-python`) | Elevate all 6 pillars cleanly without losing the technical credibility of the terminal aesthetic |
| **Research Papers** | 3 IEEE papers listed (1 title mismatches workbook) + UMKC thesis without title | **16 published IEEE conference papers**, **3 published journal articles** (with DOIs), **3 published IGI Global book chapters** (with DOIs), UMKC thesis *"Parallel SPARQL query execution using Apache Spark"* (ProQuest 10193191), **7 accepted/forthcoming papers** + **2 accepted Elsevier chapters** | Major under-representation; current page also lacks direct IEEE Xplore/DOI links |
| **Patents** | **Missing** | US Patent App Publication `US20260320633A1` (May 27, 2026) + German filing `DE 20 2026 102 997.1` (May 22, 2026) | Add dedicated Patents section on `/research/` and highlight on `/` |
| **Recognition / Awards** | **Missing** | ICSCCT 2026 Best Paper Award (University of Malta, June 2026) — *DOI/link pending verification* | Hold public badge until verification link is confirmed |
| **Books & eBooks** | 1 free eBook + generic "Two books... BPB Publications [In progress]" | 2 BPB books under contract/production with exact titles: *Generative Engine Optimization (GEO)* (ID 2947) & *Enterprise Multi-Cloud Architecture with Azure, AWS, and GCP* (ID 2948); 7 Coozmoo eBooks (*author credit unverified*) | Update BPB titles and status (`Forthcoming · Review PDF Feb 2027`); verify Coozmoo eBook credits before adding |
| **External Writing** | 16 external articles | **70+ articles** across Forbes Tech Council (7), AWS Builder Center (6), DEV.to (16+), Medium (25+), HackerNoon (5 co-authored), RankRabbit AI (3), Coozmoo (5) | Move to structured JSON data with platform/topic filtering and pagination |
| **Speaking & Media** | 2 named talks + 2 `"Video · title pending"` + 1 interview + Sessionize embed | **41 completed 2026 engagements** (keynotes, DevFests, GDG, AWS, CNCF, AI Camp, UT System, UMN) + **10+ confirmed/listed 2027 events**; MIT News, Business Standard, CNBC-TV18, NDTV Profit | Resolve both pending video titles (`CKbucqOzy_0` → ICICI 2026 Keynote; `H5OqtMlefKw` → ICAITS'26 Keynote); add filterable Talks archive + Upcoming 2027 + Media section |
| **Open Source** | 2 generic entries pointing to `github.com/hastimal` | **`google/adk-python#8535`** (merged via Copybara), **`docker/mcp-gateway#644`** (open, endorsed), SciPy 2026 PR `#1258` review, **12 licensed public repos** | Feature upstream PRs first, then categorized licensed repos with exact GitHub URLs |
| **Peer Review, Judging & Mentoring** | High-level bullets only on `/community/` (no counts/evidence) | **100+ conference paper reviews** (PEARC'26, ICEI, INDICON, etc.), **19+ journal reviews** (Elsevier, Springer, JMIR), **2 book reviews** (Manning *Grokking GPU Programming*, BPB), **12 university hackathons**, Webby Awards (IADAS), NFTE, IEEE CS Grant Program, WiBD mentoring | Add structured Service & Leadership showcase using **aggregate counts & venues only** (never confidential manuscript titles) |
| **Memberships & Credentials** | 3 GCP certs (Credly), IEEE Senior Member, ORCID, Forbes Tech Council | Adds ACM Professional Member, IADAS Associate Member, IEEE Computer Society, TSI Life Member, AI 2030, KSUG.AI | Expand `/credentials/`; keep `Exam` tab items strictly excluded until earned |
| **Press & Expert Panels** | 3 press links + 2 Senior Executive profiles | **40+ expert panels/quotes** (Forbes Tech Council 14+, Senior Executive 25+, Outlook Business, Adgully, MIT News, CNBC-TV18, Business Standard) + PR syndications | Distinguish editorial press from expert panels and syndicated PR |
| **Social / Profile Links** | GitHub, Scholar, IEEE, ORCID, Medium, Forbes (Substack on `/about/` only) | Adds Dev.to (`dev.to/hjangid`), HackerNoon (`hackernoon.com/u/hastimal`), Sessionize (`sessionize.com/hastimal-jangid/`), Muck Rack | Standardize social links in sidebar/footer from a single config file |

---

## 3. Confidential & Unverified Data — DO NOT PUBLISH

> [!CAUTION]
> The following items from the evidence workbook **must be excluded** from the public website, GitHub repository, and data files:

1. **Private financial, payment & author-slot notes**:
   - Everything in `WIP- Hastimal - Research Projec`, `WIP-Working Sheet-PGHM`, `WIP-Book ID - 2947 - GEO`, and `WIP-Book ID - 2948 - Cloud` (e.g., payment amounts, pending payments, author slot splits, `"REJECTED?"` notes).
2. **Private email & Drive URLs**:
   - All `mail.google.com/mail/u/?authuser=jangid.hastimal@gmail.com...` links and private Google Drive folder links.
3. **Confidential peer-review records**:
   - Specific manuscript titles, paper IDs, and author names from `Review - JournalsBooks` and `Review - ConferencesPapers`. Only publish **journal/conference names, roles, dates/years, and aggregate counts**.
4. **Personal / third-party contact details**:
   - Co-inventor residential cities from patent filings (link to Google Patents / DPMA directly instead).
   - Internal organizer/contact names in `Judging`, `CoachingMentoring`, and `Speaking` (e.g., coordinator names).
5. **Unverified / Target-Only Items** (hold until verified):
   - `Exam` tab: This is a certification *roadmap/study list*, **not** earned certifications. Only list certifications with verified Credly/badge links.
   - `Books` rows 4–10 (Coozmoo eBooks): Workbook explicitly flags *"Obtain author credit and original PDF"*.
   - `Recognition` row 2 (ICSCCT 2026 Best Paper Award): Workbook flags DOI/link missing and WIP sheet flags *"BEST PAPER NOT FOUND"*.
   - `Speaking` entries marked `(verify)`, `title pending`, `Backup / postponed`, or lacking public links.
   - `PR & Syndication` row 6 (DNA India) marked *"Potential media coverage"*.
   - `Authorship - Pending` items & River Publishers proposed chapter: Do not list as published; optionally include under a clearly labeled *Forthcoming* subsection only after user sign-off.
6. **Tracking query parameters**:
   - Strip `?utm_source=chatgpt.com` and trailing `?` from all published links.

---

## 4. Recommended Design Direction (Evolution, Not Redesign)

Preserve the **existing terminal-inspired visual identity** — including the `~/` navigation convention, developer-oriented typography (`JetBrains Mono` / `Fira Code`), dark `#050505` / `#131313` card aesthetic, color-coded accent borders, and `$ command` eyebrows. **Do not replace the site with a generic corporate portfolio template.**

Modernize and refine within that recognizable personality:

- **Typography & Readability**: Keep monospace (`JetBrains Mono` / `Fira Code`) as the primary site voice — navigation (`~/`), eyebrows (`$ ls ...`), metadata, badges, headings, and card chrome. Use `Inter` sparingly for longer prose descriptions (matching the existing `BlogPost.astro` pattern) to improve readability without losing the engineering feel.
- **Content Hierarchy**:
  - **Home Hero (`$ whoami`)**: Tighter positioning covering all 6 roles (AI Entrepreneur · Researcher · Inventor · Author · International Speaker · Open-Source Contributor), a compact terminal-style stat strip (e.g., `19+ Publications`, `2 Patent Filings`, `40+ Talks`, `12+ OSS Projects`, `100+ Peer Reviews` — strictly verified counts), and clear CTAs (`[ Book A Call ]`, `Explore Work →`).
  - **Ventures**: Clean terminal cards for **RankRabbit AI** and **Coozmoo Digital Solutions** on `/` & `/about/` (elevated from the current footnote, keeping the same card chrome).
- **Navigation & Responsiveness**:
  - Preserve the `~/` nav convention across all existing routes (`~/home`, `~/about`, `~/expertise`, `~/blog`, `~/talks`, `~/research`, `~/projects`, `~/writing`, `~/contributions`, `~/community`, `~/credentials`).
  - Add a clean mobile-friendly collapsible/wrapped nav bar so the header doesn't crowd small screens, and refine sticky sidebar spacing on tablet/mobile breakpoints.
- **Interactive Filtering**: Lightweight vanilla JS filters (reusing the existing `/blog/` pill-filter aesthetic) for Talks (All / Keynotes / DevFests & GDG / Upcoming 2027 / Media), Research (IEEE / Journals / Book Chapters / Patents / Thesis), and Writing (Forbes / AWS / DEV / Medium / HackerNoon).
- **Performance & SEO**: Maintain zero heavy JS frameworks (pure Astro static output), proper semantic headings, `loading="lazy"` on images, consistent link styling, Open Graph / Twitter Card meta tags, canonical URLs, and JSON-LD `Person` schema (`sameAs` links to GitHub, Scholar, IEEE, ORCID, Forbes).

---

## 5. Proposed Website Structure & Data Architecture

### Route Map (100% Backward Compatible)

All existing URLs remain unchanged:
- `/` — Upgraded hero, verified impact metrics, Ventures, Featured Research/Patents, Featured OSS (`google/adk-python`), Upcoming Talks, Selected Media.
- `/about/` — Full narrative across 6 pillars, Ventures, Media/Press highlights, standardized social links.
- `/expertise/` — Current 6 areas + Healthcare AI & Production AgentOps / Observability.
- `/research/` — Patents, UMKC Thesis, Published IEEE (16), Journal Articles (3), Book Chapters (3), optional Forthcoming section.
- `/projects/` — Upstream Open-Source PRs (`google/adk-python`, `docker/mcp-gateway`), 12 Licensed Public Labs (grouped by theme: Governance/Security, Healthcare AI, AI Search/GEO, Observability/Docker, Multi-Agent/AWS), Ventures (RankRabbit AI, Coozmoo).
- `/talks/` — Upcoming 2027, Completed 2026 (with filters + resolved YouTube titles), Media Interviews (TV/Video/News), Sessionize embed fallback.
- `/writing/` — Books (2 BPB Forthcoming + verified eBooks), Filterable External Articles archive (Forbes, AWS, DEV, Medium, HackerNoon, etc.).
- `/contributions/` — Editorial Press vs. Expert Panels (Forbes / Senior Executive) vs. Profiles.
- `/community/` — Peer Review (aggregate counts + venues), Hackathon & Award Judging, Mentoring & Coaching, Developer Community Talks.
- `/credentials/` — Verified Certifications (Credly), Professional Memberships (IEEE Senior, ACM, IADAS, Forbes Tech Council, TSI, AI 2030, KSUG.AI).
- `/blog/` — Existing native blog (unchanged routes, improved metadata).

### Data Architecture (Astro-Native, Zero External CMS)

Move hardcoded HTML entries out of `.astro` pages into typed data modules under `src/data/`:

```text
src/
├── data/
│   ├── profile.ts          # Bio, roles, verified metrics, social links, ventures
│   ├── publications.ts     # IEEE (16), journals (3), book chapters (3), thesis, patents (2)
│   ├── projects.ts         # Upstream PRs + 12 licensed public repos + ventures
│   ├── talks.ts            # 2026 completed + 2027 upcoming + media interviews
│   ├── writing.ts          # Books + 70+ external articles
│   ├── press.ts            # Editorial press, expert panels, profiles
│   ├── community.ts        # Peer review aggregates, judging, mentoring
│   └── credentials.ts      # Verified certs + professional memberships
├── components/
│   ├── StatStrip.astro
│   ├── FilterBar.astro
│   ├── PublicationCard.astro
│   ├── RepoCard.astro
│   └── TalkCard.astro
├── layouts/
│   ├── BaseLayout.astro    # Add OG/Twitter/canonical/JSON-LD Person schema
│   └── BlogPost.astro
└── pages/                  # All existing routes preserved
```

---

## 6. Phased Implementation Roadmap

### Phase 1: Foundation & Data Layer
- Create `src/data/*.ts` populated strictly with **verified, public, non-confidential** workbook entries (stripping tracking params, private URLs, and payment/WIP notes).
- Create reusable Astro card/filter components (`StatStrip`, `FilterBar`, `PublicationCard`, `RepoCard`, `TalkCard`).
- Upgrade `BaseLayout.astro` with SEO meta tags, canonical URLs, JSON-LD `Person` schema, and standardized social links.

### Phase 2: High-Impact Core Pages
- Upgrade `/` (new hero, verified stat strip, Ventures, Featured OSS, Patents, Upcoming Talks).
- Upgrade `/about/` and `/expertise/`.
- Upgrade `/research/` (Patents + Thesis + 16 IEEE + 3 Journals + 3 IGI Chapters with direct links).
- Upgrade `/projects/` (Upstream PRs + 12 licensed repos + Ventures).

### Phase 3: Speaking, Writing, Press & Community
- Upgrade `/talks/` (resolved YouTube titles, 2026 filterable archive, 2027 upcoming, Media Interviews).
- Upgrade `/writing/` (exact BPB book titles, filterable external articles).
- Upgrade `/contributions/` (editorial press, expert panels, profiles).
- Upgrade `/community/` (aggregate peer-review summary, judging, mentoring) and `/credentials/` (memberships + verified certs).

### Phase 4: Polish, QA & Deployment
- Verify all existing URLs resolve with no broken links (`npm run build` + link check).
- Confirm mobile responsiveness, dark-mode contrast, and accessibility (keyboard focus, alt text, heading hierarchy).
- Verify zero confidential/WIP data leaked into `dist/`.
- Merge to `main` and deploy via existing GitHub Actions workflow.

---

## 7. Open Questions for Approval

1. **Forthcoming / Accepted Papers**: Should the 7 accepted IEEE/Springer papers and 2 accepted Elsevier chapters appear in a clearly labeled *Forthcoming (Accepted)* section on `/research/`, or be held until published with DOIs?
2. **Coozmoo eBooks**: Should only *Win in AI Search* remain listed until author credit/PDFs for the other 6 eBooks are verified?
3. **ICSCCT 2026 Best Paper Award**: Hold off publishing until the DOI/official link is verified?
4. **Expert Panels (40+ links)**: Show the top curated highlights + a collapsible/paginated full list on `/contributions/`, or list all?
5. **Certifications (`Exam` tab)**: Please confirm which specific AWS/Azure/GCP certifications are already **earned** (with Credly links) so only verified credentials are published.
