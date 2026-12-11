## Application architecture
- Keep the home and projection experiences as TanStack routes sharing the event clock; this prevents countdown and phase drift.
- Route all petitions exclusively to Netlify Forms using validated URL-encoded POSTs; do not add another persistence or delivery service.
- Keep Netlify submission enabled only through an explicit deployment environment flag; local previews must never claim storage succeeded.
- Prerender public routes and run the postbuild static export with the detection form outside React; Netlify must detect the exact field names from HTML.
- Keep the generated portable landscape in the Netlify export without external CDN dependencies.
- Resolve the event's local schedule through its IANA timezone; device timezone must not change the event phase.
