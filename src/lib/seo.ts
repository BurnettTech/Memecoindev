export const SITE_URL = "https://memecoindev.vip";

/** Title, unique description and canonical link for a route's `head()`. */
export function pageHead({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    meta: [{ title }, { name: "description", content: description }],
    links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
  };
}
