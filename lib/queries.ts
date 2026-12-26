import { sanityClient } from "./sanity";

export async function getProjects() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "project"] | order(coalesce(publishedAt, _createdAt) desc) {
      _id, title, "slug": slug.current, category, summary, coverImage, featured
    }`
  );
}

export async function getPosts() {
  if (!sanityClient) return [];
  return sanityClient.fetch(
    `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
      _id, title, "slug": slug.current, excerpt, coverImage, category, publishedAt
    }`
  );
}

export async function getPostBySlug(slug: string) {
  if (!sanityClient) return null;
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      title, excerpt, coverImage, body, category, publishedAt, seoTitle, seoDescription
    }`,
    { slug }
  );
}
