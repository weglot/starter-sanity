import { defineCliConfig } from "sanity/cli";

// Lets the Sanity CLI (npx sanity ...) find your project, for example to deploy
// GraphQL, manage datasets or add CORS origins from the command line.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
