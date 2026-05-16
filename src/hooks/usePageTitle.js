import { useEffect } from "react";

/**
 * Sets the document title for the current page.
 * Appends the site name after the page title.
 */
export default function usePageTitle(title) {
  useEffect(() => {
    const base = "VeloraWeb London";
    document.title = title ? `${title} — ${base}` : `${base} — Websites That Grow Your Business`;
  }, [title]);
}
