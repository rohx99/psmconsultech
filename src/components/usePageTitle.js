import { useEffect } from "react";
import { company } from "../site.js";

export function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${company.brand}` : `${company.brand} — ${company.tagline}`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
