# Portfolio technical guide

## Stack

| Technology | Where it is used | Purpose |
| --- | --- | --- |
| React 19 | `client/src/App.jsx`, `client/src/components/`, `client/src/pages/` | Builds the homepage sections and individual project detail pages from reusable components. |
| Vite | `client/` | Local development server and production client bundler. `/api` requests proxy to the Express server during development. |
| CSS | `client/src/index.css`, `client/src/App.css` | Compact profile-first layout, subtle borders, responsive spacing, project thumbnails, and interaction states. |
| Node.js | `server/` | JavaScript runtime for the backend. |
| Express 5 | `server/src/index.js` | Provides the health and contact HTTP endpoints. |
| MongoDB | Configured by `MONGODB_URI` | Stores contact submissions. |
| Mongoose | `server/src/models/ContactMessage.js` | Defines and validates the contact message document and timestamps. |
| Helmet | `server/src/index.js` | Sets common HTTP security headers. |
| CORS | `server/src/index.js` | Allows the configured frontend origin to call the API. |
| express-rate-limit | `server/src/index.js` | Limits contact submissions to five requests per IP per 15 minutes. |
| dotenv | `server/src/index.js` | Loads local environment settings from `server/.env`. |
| concurrently | Root `package.json` | Runs client and server development processes together. |

## Feature map

| Feature | Implementation | What it does |
| --- | --- | --- |
| Page composition | `client/src/App.jsx` | Routes the home page and project pages, then places the shared navbar and footer around them. |
| Homepage sections | `client/src/components/` | Separate Hero, Overview, GitHubContributions, About, Skills, Achievements, Projects, Education, Contact, and Footer components. |
| Profile and overview | `Hero.jsx`, `Overview.jsx`, `client/src/App.css`, `client/public/priyanshu-profile.jpg` | Original profile photo, framed with CSS-only zoom and clipping, plus name, education, location, social links, and email. |
| GitHub contributions | `GitHubContributions.jsx` | Embeds a public contribution chart for the resume's GitHub username with a direct profile link. It depends on the external chart service. |
| Editable profile content | `client/src/data/portfolio.js` | Holds profile details, social links, skills, achievements, and education entries. |
| Editable project content | `client/src/data/projects.js` | Holds each project's route id, summary, full description, highlights, technologies, repository link, and thumbnail style. Add project content here and create a matching page component. |
| Project cards | `Projects.jsx`, `ProjectCard.jsx` | Shows concise project summaries and navigates to each dedicated detail page. |
| Project detail pages | `client/src/pages/projects/`, `ProjectDetail.jsx` | Each resume project has a distinct component and stable URL. Shared detail layout includes the full summary, highlights, technologies, repository link, and project navigation. |
| Native page routes | `App.jsx`, `RouterLink.jsx` | Uses ordinary anchor links and pathname routing, so direct URLs, refresh, and browser back navigation work with Vite's SPA fallback. |
| Contact form | `Contact.jsx` | Validates required browser fields and posts JSON to `/api/contact`; uses a mailto fallback if the API is unavailable. |
| Health indicator | `Contact.jsx`, `/api/health` | Shows whether the API and MongoDB connection are available. |
| Contact storage | `server/src/index.js`, `server/src/models/ContactMessage.js` | Validates submissions and stores them in MongoDB with created/updated timestamps. |
| API protection | `server/src/index.js` | Applies security headers, CORS policy, request size limit and per-IP rate limit. |

## Run locally

1. Install root tools with `npm install`.
2. Install frontend dependencies with `npm install --prefix client`.
3. Install backend dependencies with `npm install --prefix server`.
4. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` to a running local or hosted MongoDB database.
5. Run `npm run dev` from the repository root. Vite is on port 5173 and the API is on port 5001.

The frontend can load without MongoDB, but contact submissions will not be saved until the database connection is configured. If the API is down, the form opens the visitor's email app using the placeholder address in `App.jsx`.

## Personalize before publishing

- Edit profile, education, skills and achievements in `client/src/data/portfolio.js`.
- Edit project summaries, full descriptions, highlights, technologies and external links in `client/src/data/projects.js`. Keep each `id` aligned with the route map and matching component in `client/src/pages/projects/`.
- Replace placeholder CSS project artwork with screenshots if you want image previews.
- Confirm GitHub, LinkedIn, Codolio and email links in `client/src/data/portfolio.js` are the public destinations you want to share.
- Set the production `CLIENT_ORIGIN` and `MONGODB_URI` environment variables on the API host.
- Add a privacy notice if you plan to retain contact messages.
