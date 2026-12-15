import { breadcrumbLd } from "@/lib/seo";

// BreadcrumbList structured data matching the visible breadcrumb
// nav on static and index pages (guide/tool/category pages build
// their own alongside their other schema).
export default function BreadcrumbSchema({ items }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(items)) }}
    />
  );
}
