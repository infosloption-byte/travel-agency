# Island Atlas — backend integration handover (v0.8.2)

Status: frontend preview only. This is a proposed contract, not a deployed API or approved supplier business model. No live payment, authentication, supplier inventory, or messaging is connected. Keep supplier scope on hold.

## Frontend architecture and source of truth
React/Vite SPA; Vercel static hosting, 4 locales (en/de/fr/ru), preview noindex. Main state provider in src/main.jsx; browser storage atlas-v1-* is demo-only. Modules: data.js and destination-data.js seed inventory/guides, editorial.js enriches attraction and editorial content; phase2.js calculates lines and quotes, planner.js/assistant-plan.js build sample trips, traveler.js checkout/documents, traveler-extras.js notification history/dashboard, currency.js display FX. CMS edits, orders, cart, booking requests, itineraries, quotes, profiles, companions, notice history/preferences, saved places, language and currency are local only. No personal or payment data should be collected in preview. Never import local demo data into real accounts without explicit validation and consent.

## Proposed domain model
- User, Session, Role, TravelerProfile, Companion (owner ID; minimal required personal data).
- Destination, Attraction, ContentTranslation (entity type/id, locale, source version, review status), PhotoAsset (source, creator, license URL, exact/region label, checksum, review status).
- Listing (type, active/published status, capacity, pricing unit, currency, version); driver and bundles as catalog concepts. Supplier model TBD; do not assume ownership/commission policy.
- Cart, CartLine (item ID, date/end, guests, days, pickup/dropoff, price snapshot and expiry).
- Order/BookingGroup, Booking (owner, listing, requested dates, guests, status, quoted price cents, currency, immutable snapshots, audit trail). Quote and QuoteLine (offer, expiry, status, linked group).
- Itinerary, ItineraryDay (sequence, dates, destination, attractions, hotel/vehicle references, estimate cents); Favorite.
- NotificationEvent (owner, event ID, entity/version, event timestamp), ReadReceipt, NotificationPreference.
- Document (booking/itinerary ID, owner, version, generated timestamp, storage path, status, checksum).
- Payment and refund tables only in later approved phase. No card data in app database.

## Proposed API contract (all under /api/v1)
| Method / route | Purpose | Authorization |
|---|---|---|
| GET /destinations, /destinations/:slug, /destinations/:slug/attractions/:id | Published localized content and photo attribution | Public |
| GET /listings, /listings/:id, /bundles, /drivers | Published catalog, pagination and filters | Public |
| GET /fx | Display rates with source and as-of timestamp | Public |
| POST /auth/register, /auth/login, /auth/logout; GET /me | Secure accounts and sessions | As appropriate |
| GET/PATCH /me/profile; GET/POST /me/companions; PATCH/DELETE /me/companions/:id | Owned records | Traveler |
| GET/PUT /me/cart; POST /me/cart/validate | Reprice and validate | Traveler |
| POST /me/orders; GET /me/orders/:id; GET /me/bookings | Request creation, order receipt, records | Traveler |
| POST /me/bookings/:id/cancel | Allowed cancellation only | Owner |
| GET/POST /me/quotes; GET /me/quotes/:id; POST /me/quotes/:id/accept | Custom quotation workflow | Owner |
| GET/POST /me/itineraries; GET/PATCH/DELETE /me/itineraries/:id | Saved trip management | Owner |
| GET/PUT /me/favorites | Saved places | Owner |
| GET /me/notifications; POST /me/notifications/read; GET/PATCH /me/notification-preferences | Durable history and read state | Owner |
| GET /me/documents; GET /me/documents/:id/download | Access-controlled document download | Owner |
| GET/PATCH /admin/bookings/:id, /admin/quotes/:id | Review allowed transitions and offers | Authorized staff |
| CRUD /admin/listings, /admin/content, /admin/media, /admin/translations | Moderated content and catalog | Authorized staff |

All mutations validate schema, resource ownership and permissions server-side. Use pagination, structured error codes with locale-independent message keys, optimistic versioning/ETag where needed, idempotency keys for create order and accept quote. Return 400 invalid input, 401 unauthenticated, 403 forbidden, 404 missing, 409 stale price/capacity or conflicting state, 429 rate limited. Document actual request/response schema in OpenAPI before implementation.

## Business invariants from frontend
- Base prices USD; use integer cents server-side, currency conversion presentation only. Do not accept client-calculated totals as authoritative.
- Hotel quantity = nights × ceil(guests / 2) in current demo; check-out after check-in, max 365 nights. Real room occupancy rules need approval.
- Vehicle requires pickup/dropoff and valid traveler capacity; day hire 1–21 days, transfer quantity one. Live distance-based pricing not connected.
- Other service estimates per guest; capacity and active listing verified at cart review.
- Checkout requires sample name, valid lines and acceptance; creates Requested records, no payment. Real checkout requires transactional inventory locks/holds and idempotency.
- Quote eligibility: Offered, unexpired, nonnegative total, current valid lines; cents allocated with remainder reconciliation. Server must validate quoted price/version at acceptance.
- Booking and quote status transitions must be explicit, authorized, audited and concurrency-safe. Requested is not Confirmed; demo confirmation not a real supplier reservation.
- Calendar hides Cancelled/Declined; active estimate excludes cancelled/declined, does not add itinerary costs.
- Notification transitions persisted by entity/version; user scopes cannot be trusted from client; outbox for future email/SMS; no communication delivery in preview.
- Documents must stay marked DEMO until a real booking confirmation and authorized payment/settlement flow exist.
- Dates use ISO calendar dates for travel services; use Asia/Colombo for Sri Lanka travel-day boundaries; timestamps UTC.

## Security and operations gate
Real authentication: hashed passwords (Argon2id or equivalent), verification/reset, secure HttpOnly SameSite cookies or reviewed token architecture, CSRF protection, CORS allowlist, RBAC and object-level auth on every private endpoint. Admin demo UI is public and has no real access control. Implement audit logs, rate limits, input validation, upload size/type checks, signed media/document URLs, encrypted transport and storage, privacy retention and deletion, backups/restore tests, monitoring and alerting. No secrets in Vite frontend. Verify provider agreements, image licensing, exact-photo review, travel industry obligations, privacy notices and supplier/payment terms before launch. Replace sample services and noindex only after launch approval.

## Migration sequence (proposal)
1. Approve roles, domain schema and API contract, then create isolated staging environment.
2. Read-only catalog/guide/media/translation APIs; keep fallback seeds only in demo mode.
3. Secure accounts, profiles, favorites, itineraries; validate data migration policy.
4. Cart, repricing, holds, booking requests and quote state machine; integration/concurrency tests.
5. Notification outbox, documents, admin permissions and audit logs.
6. Supplier model, real rates/payments and AI integrations only after explicit approval.
7. Final commercial readiness, external security audit, recovery test, monitoring, rollback and indexing approval.

## Acceptance gates
All unit tests and static route checks pass; browser audit on desktop/mobile; no unhandled runtime exceptions; keyboard and accessibility review; correct photo attribution and visual relevance; translation review; no private routes in public sitemap; confirm actual production service inventory and legal/commercial launch prerequisites. Browser-local storage is not secure persistence. Keep Vercel previous production deployment available for rollback.
