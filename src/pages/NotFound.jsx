import { usePageTitle } from "../components/usePageTitle.js";
import { Arrow, Button, PageHero } from "../components/ui.jsx";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <PageHero eyebrow="404" title="This page doesn't exist." intro="The link may be old or mistyped.">
      <div className="mt-10">
        <Button to="/">Back to home <Arrow /></Button>
      </div>
    </PageHero>
  );
}
