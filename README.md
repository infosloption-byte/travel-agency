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

### Destination refinement v0.6.0
Consolidated responsive destination filters and custom keyboard-accessible dropdown panels; unified editorial overview with location and visit sidebar; practical cards and nearby destination cards. Interactive Leaflet/OSM preview maps display curated attraction and local reference pins, category and text filters, details, sources and Google Maps links. Map reference coverage for restaurants/hotels is initially limited to Galle, Colombo and Unawatuna; other locations have category search links and an admin map-point editor. Demo inventory without coordinates is not plotted. Set VITE_GOOGLE_MAPS_EMBED_KEY as a domain-restricted Maps Embed API browser key in Vercel to enable the Google map in the overview sidebar; no key is included in the repo. OSM tiles are for low-traffic preview; use a compliant commercial map provider before launch. Nearby distances are straight-line; estimated durations are rough model-based ranges, not route estimates. No supplier portal or backend changes.

### v0.6.1 Attraction photographs and quick cart
Explore Nearby uses three desktop columns, two tablet columns and one mobile column. Lazy place-specific Commons filename or Wikipedia article image resolution with license and attribution validation; regional imagery explicitly labeled, missing photos have a fallback and source-search link. Admin may set an exact Commons filename for an attraction. External photo availability and article image matches require visual verification; no photos downloaded or bundled. Header cart opens a native modal right-side drawer with shared reviewed cart data, removal, totals, details, keyboard dismissal and full-cart navigation. No checkout, supplier or backend changes.

### v0.6.2
Explore Nearby uses four columns from 1200px, three from 901px, two from 621px and one on mobile. All native select controls across the app use the shared themed select with viewport-aware floating menu, keyboard navigation and stable localized option values. Existing form handlers and cart data are retained. Browser interaction verification remains separate from unit tests.

### v0.6.3
Four-column nearby destination cards, compact icon-based attraction filters, destination-specific photo references and bounded build-time Wikimedia cache with attribution. Browser fallback attempts regional photos before a labeled local illustration. No claim of complete verified photo coverage until the build cache and browser image checks pass.

All 15 destinations now have manually sourced, attributed direct Wikimedia references (Hiriketiya uses a labeled nearby Dickwella image). Additional exact attraction sources include Galle Clock Tower, Dutch Reformed Church, Maritime Museum, Meeran Mosque and lighthouse. Local cache availability depends on upstream responses; remaining attraction-specific coverage is not complete.

### v0.6.4
Shared single-row desktop filter toolbar across catalog, global search, driver directory and admin listing/booking filters. Compact transfer quotation fields preserve prefilled journey details. The main map uses geographic Leaflet/OpenStreetMap tiles and seeded destinations, attractions and sourced local points, with searchable synchronized list, category/destination/type/saved filters and guide/service links. No new live POI, route or supplier data. Mobile wraps within the same panel. Existing schematic itinerary diagrams remain unchanged.

### v0.6.5
Homepage benefit cards link to planning, transport, stays and offers. Homepage journal previews up to four notes in a responsive grid; the full journal remains unchanged. A one-time additive browser-local migration introduces the fourth note without overwriting existing CMS edits. New copy is available in English, German, French and Russian. No backend or booking changes.

### v0.6.6
Desktop benefit cards retain their detailed design; tablet and mobile use four compact icon-and-label links per row. Reduced the combined benefit-strip margin, padding and immediately following destination-section padding without changing later section or journal spacing. Full accessible link names retained.

### v0.7.0 Traveler and discovery readiness
Three-step demo checkout, request receipt, sample profiles and companions, downloadable plain-text records and itineraries, status-based local notifications, travel information center and static SEO preview pages, sitemap, robots and llms.txt. Public preview remains noindex. No real authentication, payment, voucher, messaging or backend. New labels and travel-topic summaries have DE/FR/RU translations; full UI/editorial and exact photo coverage remain incomplete. CMS audits help identify remaining content. No supplier changes.

### v0.7.1
Compact traveler account headings; removed duplicate panel titles. Header and footer use fixed native language names and persistent currency preference. Daily USD-based ExchangeRate-API display conversions with attribution and cached rates; USD remains the canonical amount for records, admin, documents and assistant chat parsing. Numeric catalog filters and planner budgets convert back to USD. Sri Lanka clock uses Asia/Colombo; Colombo weather uses Open-Meteo non-commercial preview API, with attribution and explicit unavailable state. Commercial weather service terms must be arranged before launch. No new backend or real payment.

### v0.8.0 — frontend readiness
Branded browser-generated PDF sample records (no valid vouchers or payments); dashboard metrics, next trip and upcoming service lists; persistent local notification history and preferences; nine detailed travel topics translated in four languages, language-specific topic URLs and hreflang, breadcrumb/Article schema and llms-full.txt. Public preview remains noindex. Other multilingual editorial/UI coverage and exact authentic photograph coverage remain incomplete. Improved photo fallback/caching, lazy page and PDF imports, skip link and image decoding. No supplier or backend changes. Browser acceptance and accessibility/performance audits still required.

Added 60 source-matched guide overview, history, visit and tips translations per language. This does not yet cover all long editorial stories, attractions, listings, runtime messages or PDF labels.

### v0.8.2
Photo candidate and cache hardening; retained Pidurangala source; translated validation/empty-state/SEO strings; storage resilience and static link audit. Browser audit workflow and backend integration handover in docs/. Exact image coverage, human linguistic review and browser audit findings must be checked separately. Supplier/backend not implemented.

### v0.8.3
Frontend only: route error recovery, searchable CMS photo status audit, per-place coverage and unresolved names in quality report, photo manifest retry and improved browser audit startup diagnostics. Two exact source gaps remain unless verified images are acquired. No backend or supplier code.

### v0.8.4 — advanced accommodation
Hotel detail includes room types, explicit occupancy/quantity, four meal plans, date-based sample stock, facilities, comparison of up to four hotels, regional gallery and illustrative room layouts, local admin gallery upload, booking policies and nearby links. Room configuration and USD cents estimates flow through cart, quotes, checkout, account/admin and voucher downloads. Legacy hotel cart lines/bundles keep the original pricing rule; sample stock is validated across overlapping explicit room cart lines, not real bookings or holds. Admin > Hotels > Manage rooms saves browser-local configuration. No supplier portal, backend, actual inventory or payment. Gallery images are not verified property photos; uploaded images are user-provided. Review browser acceptance and existing accessibility audit separately.

### v0.8.5 — advanced transportation
Six configurable categories and rental modes, vehicle specification/gallery, passenger/luggage/child seat limits, optional preferred driver, stops and indicative distance estimates, manual total mileage, USD itemized rates, sample stock/blocked dates, comparison and category filters, admin vehicle configuration. Advanced cart lines carry details to checkout, quotes, account/admin and PDF vouchers. Legacy transport lines keep prior pricing. Stock checks conservatively count explicit selections per day (including return interval); no actual fleet holds, no live routing or payments. Vehicle images are illustrations or admin uploads, not verified fleet photos. Frontend-only.

### v0.8.5+ui.1 (frontend UI refinement)
Hotel/vehicle comparison moves to a non-modal right-hand drawer with compact/maximized/minimized states and intact selections. Header notifications open a modal right-side drawer using shared notification history/preferences/read state; signed-out visitors see a sign-in prompt. Account icon opens a responsive dropdown with traveler links and demo sign-in/sign-out. Fixed a pre-existing global search reference to undefined catalog comparison state. No backend or supplier changes.

### v0.8.5+ui.2
Branded pre-React boot screen and lazy-route skeleton; static SEO content remains available without JS or after startup timeout. Compact comparison headers, aligned columns and quick add actions; shared hotel/vehicle booking forms in modal; tours, activities and bundles quick cart forms. Destination guides are separately stored planning-only cart entries, never bookable or included in totals. No backend or supplier changes.

### v0.8.5+ui.3
Vehicle images: six category reference photos with Commons attribution cached at build time; bundled category-specific SVG fallback for every category. Shared listing, comparison, detail and cart media, prioritizing authorized admin uploads. Reference photos do not identify actual fleet vehicles. Existing attraction manifest is unchanged.
