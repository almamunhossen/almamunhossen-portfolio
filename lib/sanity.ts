import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const sanityConfigured = Boolean(
  projectId && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectId)
);

export const sanityClient = sanityConfigured
  ? createClient({ projectId: projectId!, dataset, apiVersion, useCdn: true })
  : null;

const builder = sanityConfigured
  ? imageUrlBuilder(createClient({ projectId: projectId!, dataset, apiVersion, useCdn: true }))
  : null;

export function urlFor(source: unknown) {
  if (!builder) return null;
  return builder.image(source as Parameters<typeof builder.image>[0]);
}
