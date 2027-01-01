import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.alphayohanna.com";

function setAttribute(selector, name, value) {
  document.head.querySelector(selector)?.setAttribute(name, value);
}

// Keeps the title, description and canonical address in step with the current
// page. index.html holds the homepage values, which is what link-preview
// crawlers see because they don't run JavaScript.
export function usePageMeta({ title, description, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = SITE_URL + pathname;
    document.title = title;
    setAttribute('meta[name="description"]', "content", description);
    setAttribute('meta[property="og:title"]', "content", title);
    setAttribute('meta[property="og:description"]', "content", description);
    setAttribute('meta[property="og:url"]', "content", url);
    setAttribute('meta[name="robots"]', "content", noindex ? "noindex" : "index, follow");
    setAttribute('link[rel="canonical"]', "href", url);
  }, [title, description, noindex, pathname]);
}
