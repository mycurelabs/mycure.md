# Website Phase 1A and 1B: launch checklist

`design/layout-exploration` is an exploration. Before any of it reaches main:

- [ ] **Search:** flip robots to index (`robots` in `components/site/pages.ts`; `/find` pages set their own) and restore the sitemap with the new routes (`app/sitemap.ts` is main's legacy list on this branch).
- [ ] **Titles over 60 characters:** trim each in `components/site/page-meta.ts`:
  - `/clinics` (68): Multi-Branch Clinic Management Software for Clinic Networks | MYCURE
  - `/company-clinics` (78): Company Clinic Software for Consults, Certificates and Medicine Stock | MYCURE
  - `/diagnostics` (71): Diagnostic Center Software for Lab Results and Specimen Labels | MYCURE
  - `/maestro` (62): Maestro, a Separately Priced Add-on for Local Working | MYCURE
  - `/modules/inventory` (64): Inventory: Clinic Stock Across Branches and Stock Rooms | MYCURE
  - `/modules/patient-flow` (68): Patient Flow: Clinic Booking, Check-in and Queue Management | MYCURE
  - `/modules/pharmacy` (66): Pharmacy: Prescription Book and Pharmacy Logs for Clinics | MYCURE
  - `/modules/pos` (62): POS: Sell Products and Services at the Clinic Counter | MYCURE
  - `/skin` (70): Skin and Aesthetic Clinic Software for Consent, POS and Stock | MYCURE
- [ ] **Photos:** replace the 22 placeholder photos (`.ph` frames labelled PLACEHOLDER) with real images.
- [x] **Phase 1B rebuild:** the 25 pages are React components on the Website blocks (`components/site/blocks.tsx`, one `page.tsx` per route); the JSON-HTML import is retired.
- [ ] **Directory and booking (`/find`, `/find/doctors/<slug>`):** static demo data with a "Demo data" banner. Before launch: wire to hapihub, add clinic profile pages (clinic rows are not links yet), real sign-in, and decide the three open proposals (shown at defaults: Clinic log in in the chooser, inset dividers, no HMO counts). Keep them noindex until then.
- [ ] **Live `/booking`:** untouched; decide whether `/find` replaces it.
- [ ] **Replaced live pages:** this branch replaces five live pages (home, `/clinics`, `/corporate`, `/diagnostics`, `/skin`). Confirm the replacements before merging.
- [ ] **Analytics:** Google Analytics, Vercel Analytics and Speed Insights load only when `VERCEL_ENV === "production"`.
