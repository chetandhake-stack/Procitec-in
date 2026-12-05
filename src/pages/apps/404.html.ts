import type { APIRoute } from "astro";

// Render the same error template with the original application path.
export const GET: APIRoute = ({ rewrite }) => rewrite("/404");
