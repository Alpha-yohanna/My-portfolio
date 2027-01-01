import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { usePageMeta } from "../hooks/usePageMeta";

function NotFoundPage() {
  usePageMeta({
    title: "Page not found | Alpha Yohanna",
    description:
      "This page doesn't exist on alphayohanna.com.",
    noindex: true,
  });

  return (
    <PageHeader
      title="This page doesn’t exist"
      actions={
        <Button as={Link} to="/" arrow="forward">
          Go to the homepage
        </Button>
      }
    >
      <p>The link may be old, or the address may have a typo in it.</p>
    </PageHeader>
  );
}

export default NotFoundPage;
