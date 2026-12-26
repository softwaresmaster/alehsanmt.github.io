# alehsanmt.com

Static site on GitHub Pages. Pages are grouped by business area, and each page is `folder/index.html`.

| Folder | What it holds |
|---|---|
| `/` and `/ar/` | English and Arabic homepages |
| `about/` | Founders and Saudi partner |
| `markets/` | One folder per country or city we serve |
| `products/` | Our own products, such as e-Tasbeeh, with their policies |
| `blog/` | Blog list and one folder per article |
| `legal/` | Terms, company privacy notice, refunds |
| `ar/` | Arabic versions, using the same folder names |
| `assets/`, `images/` | Shared styles, scripts, fonts and pictures |

Rules
- Link from the site root (`/markets/uae/`), never with `../`.
- The small `.html` files in the root and in `ar/` that share a name with a page only redirect old addresses. Keep them, because Google and old links still use them.
- When you add a page, add it to `sitemap.xml`.
