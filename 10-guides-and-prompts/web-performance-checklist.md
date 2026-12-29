# 31-Point App Performance Checklist

## Frontend

1. Add skeleton loading screens.
2. Serve images in WebP or AVIF.
3. Debounce search and autocomplete inputs.
4. Update the UI before the server responds (optimistic UI).
5. Lazy load images below the screen.
6. Render pages on the server or at build time (SSR or SSG).
7. Load third-party scripts after the page.
8. Split JavaScript by page.
9. Virtualize long lists.
10. Prevent unnecessary rerenders.
11. Self-host fonts and limit font weights.
12. Stream AI responses token by token.

## API and backend

13. Prevent duplicate API calls.
14. Paginate API results.
15. Move slow tasks to a background job queue.
16. Set timeouts for external API calls.
17. Run independent requests in parallel.
18. Cache frequently accessed data with Redis.
19. Trace slow backend requests with OpenTelemetry.
20. Remove unused dependencies.

## Database

21. Fix N+1 queries.
22. Add database indexes for common queries.
23. Select only the columns you need.
24. Use database connection pooling.

## Network and infrastructure

25. Serve static files through a CDN.
26. Enable Brotli or Gzip compression.
27. Enable browser caching for static files.
28. Place servers close to the database.
29. Load balance traffic across multiple app instances.

## Measure

30. Track real user speed with a performance monitoring tool.
31. Test on slow phones and networks.

[Back to guides](README.md)
