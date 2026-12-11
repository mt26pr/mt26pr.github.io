# Marko Taro - Portfolio

Personal portfolio of Marko Taro, IT Systems Administration student (TalTech) and full-stack infrastructure builder based in Tallinn, Estonia.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the built dist/ locally
```

Requires Node.js 20.19+ (22 recommended, see `.nvmrc`).

## Editing content

All personal content lives in [`src/data/portfolioData.ts`](src/data/portfolioData.ts):

| Export          | Controls                                     |
| --------------- | -------------------------------------------- |
| `profile`       | Name, availability badge, bio, contact links |
| `aboutText`     | About section paragraphs                     |
| `quickFacts`    | Metric cards in About                        |
| `timeline`      | Experience & Education timeline              |
| `projects`      | Project cards (set `github` / `demo` URLs)   |
| `homelab`       | Homelab bento cards                          |
| `siemLogLines`  | Simulated log stream in the SIEM card        |
| `stack`         | Technical stack categories                   |
| `terminalTabs`  | Hero terminal commands and output            |

Search for `TODO: replace` to find placeholder repository URLs if you want to link specific project repositories.

## Project structure

```
src/
  components/        Page sections (Navbar, Hero, About, Experience, Projects, Homelab, Stack, Contact, Footer)
  components/ui/     Reusable primitives (GlowCard, Reveal, SectionHeading, FilterTabs)
  components/icons/  Brand SVG icons (GitHub, LinkedIn)
  data/              portfolioData.ts - all editable content
  hooks/             useActiveSection (navbar scroll-spy)
  lib/               Shared motion presets
  index.css          Tailwind theme tokens and component styles
public/
  _headers           Cloudflare Pages security and caching headers
```

## Deployment

### Cloudflare Pages (recommended)

1. Push this repository to GitHub.
2. Cloudflare dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git -> select the repository.
3. Build settings:
   - Framework preset: `Vite` (or `None`)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable (optional): `NODE_VERSION=22`
4. Save and Deploy.
5. Custom domain: Pages project -> Custom domains -> Set up a custom domain. If the DNS zone is on Cloudflare the record is created automatically; otherwise add the CNAME record shown by Cloudflare at your registrar.

### GitHub Pages (alternative)

For a project site served from `https://<user>.github.io/portfolio/`, build with the base path set:

```bash
BASE_PATH=/portfolio/ npm run build
```

For a user site (`<user>.github.io`) or a custom domain, no base path is needed.

## License

Content (text, project descriptions) (c) 2026 Marko Taro. Code may be reused with attribution.
