import { site } from "@/lib/site";

// Allow everything: /search and /saved carry a noindex meta tag,
// which only works if crawlers are allowed to fetch those pages
// and see it. Blocking them here would risk the bare URLs being
// indexed without content instead.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
