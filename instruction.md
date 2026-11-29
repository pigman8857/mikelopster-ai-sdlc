- Initialize NextJs project within the root directory using https://nextjs.org/docs/app/getting-started/installation as reference, using create-next-app
- After the project has been intialized, set up values, secret followed by Typescript, app router and Tailwind guide
- verify with `npm run dev` or equivalent command

## API spec

- Add a Hello World API at `/api/hello` that returns `{ "message": "Hello World" }`
- Design an API spec in Swagger (OpenAPI) format covering every page in the Next.js app, and serve it at `/docs`
- verify with `npx @redocly/cli lint public/docs/openapi.yaml` (no errors) and open `/docs`

## Home page and search backend

- Implement the home page and search endpoints from the spec (categories, products with search, promotions, deals) on a SQLite database
- Connect the storefront to the API: every row, tab, slide, banner and brand loads from it, and search shows results at `/?q=&category=`
- verify the storefront looks as before, and that search, tabs and category links show the right products

## Database diagram

- Draw the current database as a Mermaid ER diagram, using https://mermaid.ai/open-source/syntax/entityRelationshipDiagram.html as reference, and serve it at `/mermaid.html`
- verify the diagram matches the live schema and renders without errors

## Tests

- Add unit and integration tests covering the backend features
- verify with `npm test` and `npm run test:integration`, and show the test report

## Docs and onboarding

- Summarize the work in `CLAUDE.md`
- Create an `onboard` skill that seeds the starting data so a developer can begin work, based on the data the storefront shows now
- verify by deleting `data/farmart.db` and running the `onboard` skill: every step passes
