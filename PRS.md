# Product Requirements Specification

## 1. Product summary

**Product:** Priyanshu Portfolio  
**Type:** Personal portfolio website  
**Status:** Initial implementation  
**Primary stack:** MERN (MongoDB, Express, React, Node.js)

The site introduces Priyanshu Kumar Prasad as a Computer Science student and full-stack developer, presents resume-based projects, education, skills and achievements, and gives visitors a direct way to make contact. Its visual direction follows a compact profile-first layout with subtle borders, small metadata, and clear project cards, based on the supplied Chánh Đại reference.

## 2. Goals

- Make the owner’s role, approach and best work clear within a short visit.
- Present the owner profile first, followed by overview, social links, GitHub activity, about, projects, education and highlights in a polished layout that works on mobile and desktop.
- Provide a working contact path backed by an API and MongoDB.
- Keep personal content easy to update without changing the page structure.

## 3. Audience

- Recruiters and hiring managers reviewing the owner’s experience.
- Potential clients or collaborators looking for a developer.
- Peers who want to explore the owner’s work and contact details.

## 4. User stories

1. As a visitor, I can understand who Priyanshu is, his education and career direction from the home and about sections.
2. As a visitor, I can jump to work, about and contact sections from the navigation.
3. As a visitor, I can scan selected projects and their disciplines.
4. As a visitor, I can learn about the owner’s approach and current toolset.
5. As a visitor, I can submit my name, email and message through the contact form.
6. As the owner, I can update resume-based portfolio content and project links in one client data file.
7. As a visitor, I can open and refresh a stable URL for each project, read its full details, follow its repository link, and return through browser navigation.

## 5. Functional requirements

### FR-1: Landing and navigation

- Display the owner’s name, student/developer positioning, location and a short introduction without publishing the resume phone number or street address.
- Provide in-page links to Work, About and Contact.
- On narrow screens, provide a menu control that opens and closes the same links.
- Display the current year in the portfolio footer and hero label.

### FR-2: Project presentation

- Show three selected resume projects with a name, brief description, technology tags and GitHub link.
- Use distinct visual treatments to make entries easy to distinguish.
- Allow visitors to move from a project area to the contact section.
- Project data must be straightforward to replace in the client source.
- Each project has a stable route, dedicated React page component, full description, feature list, technology list, and available repository link.
- Direct navigation, refresh, and browser back navigation must work for each project route.

### FR-3: About and skills

- Show a short personal introduction and a skills/toolkit list.
- Show current university education, CGPA and selected resume achievements.
- Show the public GitHub contribution chart for `priyanshu-p7`; link directly to the GitHub profile if the external chart service is unavailable.
- Keep content readable and scannable on mobile and desktop.

### FR-4: Contact

- Collect name, valid email and a non-empty message.
- Submit the form as JSON to `POST /api/contact`.
- Return a clear success response after storage succeeds.
- When the API is unreachable or storage is not configured, offer an email-client fallback.

### FR-5: API health

- `GET /api/health` returns API status and MongoDB connection status.
- The client displays whether its API health request succeeded.

## 6. Non-functional requirements

- Responsive from narrow mobile screens through desktop widths.
- Use semantic sections, labels and accessible names for controls.
- Provide visible focus states and sufficient color contrast for text and controls.
- Limit request body size, apply common security headers and rate-limit contact submissions.
- Do not expose database credentials in client code; configure them as server environment variables.

## 7. Technical architecture

| Layer | Technology | Responsibilities |
| --- | --- | --- |
| Frontend | React + Vite | Portfolio UI, responsive navigation and contact submission. |
| API | Node.js + Express | Health status, contact validation and API responses. |
| Data | MongoDB + Mongoose | Persist contact messages and timestamps. |
| Protection | Helmet, CORS, express-rate-limit | Security headers, origin policy and contact abuse throttling. |

## 8. API contract

### `GET /api/health`

Example response: `{ "status": "ok", "database": "connected" }` (database can also be `disconnected`).

### `POST /api/contact`

Request body:

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "I would like to discuss a project."
}
```

Returns `201` when saved, `400` for invalid fields, `503` when MongoDB is unavailable, or `500` for an unexpected persistence error.

## 9. Acceptance criteria

- Main sections render in the intended order and anchor links reach them.
- Layout remains usable at mobile and desktop widths.
- Profile, education, skills and achievements can be edited in `client/src/data/portfolio.js`; project copy, technology lists and links can be edited in `client/src/data/projects.js`.
- The résumé section uses public portfolio data and can be printed or saved as PDF without exposing a source file containing private contact details.
- Project cards and detail pages show verified live demo links where available and repository links for all projects.
- Footer links navigate to their matching sections or pages; the email-copy button confirms when it copies the address.
- All three project URLs load directly and survive refresh; browser back returns to the prior page.
- Valid contact submissions are stored as MongoDB documents with timestamps when MongoDB is configured.
- Invalid requests are rejected and the contact route is rate-limited.
- Health status reports the API and database states.

## 10. Assumptions and open content

Profile, education, achievements, skills, project summaries and public profile links are populated from the supplied resume. The phone number and home address are intentionally omitted. Project artwork is CSS-based placeholder artwork. The resume does not list formal employment experience, so the portfolio does not invent an employment timeline; project work is represented in the selected projects section. The GitHub activity graphic relies on a public third-party chart service. No authentication or admin inbox is included; contact messages are stored in MongoDB and need a separately secured way to review them if desired.

## 11. Out of scope for this initial version

- Admin dashboard or login.
- Resume file management.
- Blog/CMS and project editing UI.
- Email delivery service or notifications.
- Analytics, consent management and hosting configuration.
