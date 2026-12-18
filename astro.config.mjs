// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://optanwar.vercel.app",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  integrations: [
    sitemap({
      // Paginated archives and 404 are noindex; keep sitemap focused on indexable URLs.
      filter: (page) => !page.includes("/page/") && !page.endsWith("/404") && !page.endsWith("/404/"),
      serialize(item) {
        const pathname = new URL(item.url).pathname.replace(/\/+$/, "") || "/";
        if (pathname === "/") {
          return { ...item, changefreq: "weekly", priority: 1.0 };
        }
        if (pathname === "/work" || pathname.startsWith("/work/")) {
          return { ...item, changefreq: "weekly", priority: 0.95 };
        }
        if (pathname === "/blog") {
          return { ...item, changefreq: "daily", priority: 0.9 };
        }
        if (pathname.startsWith("/blog/category/") || pathname.startsWith("/blog/tag/")) {
          return { ...item, changefreq: "weekly", priority: 0.6 };
        }
        if (pathname.startsWith("/blog/")) {
          return { ...item, changefreq: "monthly", priority: 0.8 };
        }
        // Service / hiring landing pages
        return { ...item, changefreq: "monthly", priority: 0.85 };
      },
    }),
  ],
  markdown: {
    syntaxHighlight: {
      type: "shiki",
      excludeLangs: ["math"],
    },
    shikiConfig: {
      theme: "github-dark",
      wrap: false,
    },
    rehypePlugins: ["rehype-slug"],
  },
});
