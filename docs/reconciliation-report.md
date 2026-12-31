# Workbook-to-Website Reconciliation Report (`feature/website-v2`)

> **Build Verified**: `17 pages` built cleanly via `astro build`.  
> **Privacy Scan on `dist/`**: **0** private Gmail links, **0** private Drive links, **0** `utm_source=chatgpt` params, **0** payment/WIP notes, **0** confidential peer-review manuscript IDs. (The string `Abrar` appears solely as published co-author `Abrar Ahmed Syed` on the JDSIS journal paper.)

## Summary Table

| Workbook Tab | Total Records | Included on Site | Excluded / Held | Reason for Exclusions / Notes |
|---|---|---|---|---|
| `Authorship - IEEEACMSpringer` | 16 IEEE | 16 | 0 | All published IEEE papers included with IEEE Xplore URLs on `/research/`. |
| `Authorship - Journals` | 3 | 3 | 0 | All 3 published journal articles included with DOIs on `/research/`. |
| `Book - Chapters` | 3 | 3 | 0 | All 3 IGI Global chapters included with DOIs on `/research/`. |
| `Thesis` | 1 | 1 | 0 | UMKC thesis (*Parallel SPARQL Query Execution Using Apache Spark*, ProQuest 10193191) included on `/research/`. |
| `Authorship - Pending` | 9 | 9 (labeled Accepted / Forthcoming) | 0 | 7 papers + 2 Elsevier book chapters clearly separated from published work on `/research/`. |
| `Patents` | 2 | 2 | 0 | US (`US20260320633A1`) and German (`DE 20 2026 102 997.1`) filings included with exact statuses on `/research/patents/`, `/research/`, and `/`. Co-inventor residential cities omitted for privacy. |
| `Recognition` | 1 | 0 | 1 | ICSCCT 2026 Best Paper Award held pending official certificate URL / DOI (see `docs/certifications-verification-report.md`). |
| `Books` | 11 | 9 (2 BPB Forthcoming, 1 Verified eBook, 6 Corporate) | 2 | 2 proposed River Publishers entries (under consideration / sample chapter) excluded until signed. |
| `Authorship - Articles-1` & `2` | ~70 rows (with cross-tab duplicates) | 39 curated & deduplicated | ~31 duplicates / minor cross-posts | Duplicates between Articles-1 and Articles-2 removed. Tracking query params (`?utm_source=...`) stripped. |
| `Speaking` | 53 rows | 33 completed 2026 + 7 upcoming 2027 | 13 | Excluded duplicate/media rows (moved to `/media/`), `(verify)`, `Backup / postponed`, and private-email-only items. |
| `MediaInteriew` | 3 (+ 2 TV in Speaking) | 5 | 0 | Consolidated on `/media/` (CNBC-TV18 ×2, MIT News, Business Standard, NDTV Profit). |
| `Authorship - Contributions` & `Quoted & Expert Panel` | ~42 unique | 4 editorial + 15 featured/curated panels + 4 profiles | ~19 older/duplicated rows | Deduplicated Forbes/Senior Executive panels; added searchable archive on `/contributions/`. |
| `PR & Syndication` | 5 | 0 | 5 | Press releases / syndications / unverified "potential media coverage" kept separate from editorial press. |
| `Open-Source` | 17 | 5 upstream + 12 public licensed repos | 1 (2018 AWS Glue question) | All code PRs, related issues, SciPy review, and all 12 licensed public repos included on `/projects/`. |
| `Review - JournalsBooks` & `ConferencesPapers` | 120+ reviews | Aggregate counts & venues only | All individual manuscript titles/IDs | Confidential peer-review details strictly excluded; aggregate summary published on `/judging/` and `/community/`. |
| `Judging` | 23 (17 completed + 6 upcoming) | 15 completed + 6 upcoming | 2 merged NFTE rows | Consolidated NFTE pitch rounds; third-party coordinator names excluded. |
| `CoachingMentoring` | 13 | 4 grouped programs | 9 overlapping NFTE sub-sessions | Consolidated into clean program-level entries on `/community/`. |
| `Membership` | 8 | 8 | 0 | All 8 memberships included on `/credentials/`. |
| `Exam` | 60+ target exams | 0 (roadmap only) | All | Excluded from public site; tracked in `docs/certifications-verification-report.md`. |
| `WIP-*` tabs (4 tabs) | Internal tracking | 0 | All | Strictly excluded (private payments, author-slot notes, rejected drafts). |
