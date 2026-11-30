# Website Phase 1A: launch checklist

`design/layout-exploration` is an exploration. Before any of it reaches main:

- [ ] **Search:** flip robots to index (`robots` in `app/(site)/[[...slug]]/page.tsx`) and restore the sitemap with the new routes (`app/sitemap.ts` is main's legacy list on this branch).
- [ ] **Titles over 60 characters:** trim each in the page source:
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
- [ ] **Phase 1B rebuild:** rebuild the pages as components on the lfh-storybook Website blocks. The JSON-HTML import (`scripts/import-site-draft.py` → `content/site/pages.json`) is not the final build.
- [ ] **Replaced live pages:** this branch replaces five live pages (home, `/clinics`, `/corporate`, `/diagnostics`, `/skin`). Confirm the replacements before merging.
- [ ] **Analytics:** Google Analytics, Vercel Analytics and Speed Insights load only when `VERCEL_ENV === "production"`.
