# v0.8.2 frontend readiness

Approved baseline: v0.8.1 (54/55 user tests; Pidurangala pending). New photo sources must pass attribution/license checks and actual download checks. A regional source is not an exact photo. Unresolved images remain labeled; a metadata reference alone does not prove visual coverage.

Run npm test, npm run build; inspect dist/quality-report.json and media/catalog.json. Browser audit: npm install --no-save playwright@1.51.1 @axe-core/playwright@4.10.2 lighthouse@12.4.0; npx playwright install chromium; npm run preview; npm run audit:browser (BASE_URL optional). Report is audit-results/browser-report.json. The GitHub workflow runs this on main and can be manually dispatched. Audit findings are not silently suppressed. Lighthouse scores vary by machine; no claim of accessibility conformance from automated checks alone.

Before launch: manually test remaining photos, localized UI/validation, all account and booking flows, keyboard navigation, assistive tech, responsive performance, local storage recovery, network failures and external resource links. Review all dynamic/CMS content and ensure no sample data is presented as live. Keep preview noindex and supplier/backend on hold.
