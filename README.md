# Island Atlas — Sri Lanka travel frontend

React + Vite, React Router, Lucide icons. Run npm install, npm test, npm run dev or npm run build. Routes: /, /destinations, /hotels, /vehicles, /tours, /experiences, /deals, /planner, /account, /admin, /journal. All inventory, prices, requests, and login states are synthetic demo data in browser localStorage. No real authentication, booking, payment, AI, or live supplier availability. Never enter real personal information. Admin is a public preview, not an authorization boundary. Reset via Admin. Planner is deterministic and only illustrative, not route validated. The backend must own identity, roles, supplier availability, payments and booking state. Original theme; LessTaxi used as functional reference. Photo credits available in footer; photographs illustrate regions, not suppliers. Production indexing disabled intentionally.

## Phase 2
Added interactive schematic map, itinerary editor with manual estimates, calendar + ICS export, local multi-service cart, custom quotations with admin offer/accept/decline, driver directory, travel bundles, advanced catalog filtering, navigation language switch (English/German/French/Russian; content remains English), and local homepage/journal CMS. All Phase 1 and 2 data is local demo-only; no live maps, route times, supplier feeds, external AI, real login or payments. No real personal data. Test with npm test; Vercel build runs all unit tests.

### Frontend v0.3.1
Adaptive primary navigation keeps links on one line and places overflow in More; category and destination rails use symmetric gutters and scroll controls. Hero uses normal document flow and a separate top margin. Expanded localized footer and preview-only About, Help and Privacy pages. No real contact details or backend services are configured.

### Destination guides (v0.4.0)
15 editorial destination guides and 48 approximate attraction points. Direct routes /destination/:slug; legacy destination listing links remain supported. Distance is calculated as straight-line, not road routing. Demo tours are synthetic. Admin can edit guide content, attractions and manually sourced news. Current official notices and external news search links are provided; no live news feed. Editorial descriptions are English until additional translations are supplied. All edits and itinerary additions are local demo data.

### Detailed guides & marketplace detail v0.5.0
Expanded original editorial content for all 15 destinations, additional Galle and other attractions, individual attraction routes, visit guidance, source links and a credited Galle photo gallery. Supplier detail sections describe sample room assumptions, vehicle capacity, rate exclusions, tour inclusions to confirm and activity considerations. No invented supplier amenities or confirmed operating hours. Existing local edits retained; new editorial fields editable in destination CMS. New English editorial content and UI labels are translation-ready; full translations are not yet supplied. No live weather, road routing or news feed.

### v0.5.1 Trip assistant prototype
Local English keyword parsing, editable preferences, ordered destinations, must-see attraction selection, proposed daily slots and priced hotel/vehicle subtotals. Unpriced services remain explicit; no live LLM or route optimization. Draft is session-local and can be saved to existing demo itinerary editor. Added licensed Unawatuna and Colombo photographs and matching attraction photos where available. Full editorial translations and supplier media remain pending.
