# E16: Mobile Speed (Lighthouse) — Ours vs Live

Date checked: `2026-12-17`. Branch: `antigravity/speed`.
Method: Mobile Lighthouse (`412×823`, simulated mobile throttling, 3 runs per URL, **middle/median result** by performance score reported) against production build (`http://localhost:3023`) and live (`https://imkatconstruction.com`). Report only.

---

## Comparison Table (Median of 3 Mobile Runs)

| Page | Ours Score | Live Score | Ours LCP | Live LCP | Ours CLS | Live CLS | Ours TBT | Live TBT | Ours Weight | Live Weight | Top 3 Causes on Ours |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | 64 | 56 | 15.1 s | 11.5 s | 0.001 | 0.006 | 10 ms | 180 ms | 4.54 MB | 20.02 MB | 1. Minimize main-thread work (2.4 s); 2. Reduce unused CSS (Est savings of 339 KiB); 3. Minify CSS (Est savings of 40 KiB) |
| `/reno/` | 63 | 57 | 13.9 s | 10.5 s | 0 | 0.007 | 60 ms | 160 ms | 3.79 MB | 20.08 MB | 1. Minimize main-thread work (2.5 s); 2. Reduce unused CSS (Est savings of 376 KiB); 3. Minify CSS (Est savings of 46 KiB) |
| `/san-jose/` | 63 | 57 | 12.7 s | 9.5 s | 0.001 | 0.006 | 30 ms | 150 ms | 3.68 MB | 19.79 MB | 1. Reduce unused CSS (Est savings of 352 KiB); 2. Minify CSS (Est savings of 40 KiB); 3. Reduce unused JavaScript (Est savings of 21 KiB) |
| `/about-us/` | 65 | 58 | 6.9 s | 8.9 s | 0.001 | 0 | 10 ms | 120 ms | 1.93 MB | 13.13 MB | 1. Reduce unused CSS (Est savings of 396 KiB); 2. Reduce unused JavaScript (Est savings of 44 KiB); 3. Minify CSS (Est savings of 40 KiB) |
| `/adu-models/` | 66 | 57 | 12.5 s | 15.2 s | 0.024 | 0 | 0 ms | 170 ms | 4.19 MB | 14.05 MB | 1. Reduce unused CSS (Est savings of 347 KiB); 2. Minify CSS (Est savings of 40 KiB); 3. Reduce unused JavaScript (Est savings of 21 KiB) |
| `/models/model-a1/` | 67 | 64 | 6.2 s | 5.2 s | 0.08 | 0 | 0 ms | 130 ms | 1.79 MB | 12.82 MB | 1. Reduce unused CSS (Est savings of 332 KiB); 2. Minify CSS (Est savings of 33 KiB); 3. Reduce unused JavaScript (Est savings of 21 KiB) |
| `/adu-projects/` | 66 | 71 | 6.8 s | 4.0 s | 0.058 | 0 | 0 ms | 140 ms | 2.86 MB | 11.73 MB | 1. Minimize main-thread work (21.6 s); 2. Reduce JavaScript execution time (2.4 s); 3. Reduce unused CSS (Est savings of 345 KiB) |
| `/project/model-a1-adu/` | 55 | 45 | 6.6 s | 10.1 s | 0.224 | 0.254 | 0 ms | 130 ms | 1.26 MB | 13.57 MB | 1. Reduce unused CSS (Est savings of 354 KiB); 2. Minify CSS (Est savings of 40 KiB); 3. Reduce unused JavaScript (Est savings of 21 KiB) |
| `/adu-appraisal/` | 71 | 72 | 5.3 s | 4.0 s | 0.007 | 0 | 0 ms | 60 ms | 948 KB | 10.07 MB | 1. Reduce unused CSS (Est savings of 338 KiB); 2. Minify CSS (Est savings of 33 KiB); 3. Reduce unused JavaScript (Est savings of 41 KiB) |
| `/cities/sacramento-adu-builder/` | 80 | 60 | 3.8 s | 20.9 s | 0.044 | 0 | 0 ms | 90 ms | 1.05 MB | 18.19 MB | 1. Reduce unused CSS (Est savings of 313 KiB); 2. Minify CSS (Est savings of 40 KiB); 3. Reduce unused JavaScript (Est savings of 21 KiB) |
| `/contact-us/` | 80 | 59 | 3.8 s | 9.8 s | 0.044 | 0 | 0 ms | 130 ms | 1.25 MB | 10.51 MB | 1. Reduce unused CSS (Est savings of 377 KiB); 2. Minify CSS (Est savings of 40 KiB); 3. Reduce unused JavaScript (Est savings of 62 KiB) |
| `/adu-finance/` | 69 | 70 | 5.0 s | 3.9 s | 0.026 | 0 | 20 ms | 50 ms | 1.21 MB | 11.61 MB | 1. Reduce unused CSS (Est savings of 390 KiB); 2. Reduce unused JavaScript (Est savings of 41 KiB); 3. Minify CSS (Est savings of 40 KiB) |
