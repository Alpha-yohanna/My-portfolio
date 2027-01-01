import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { contactInfo } from "../data/siteData";
import { terms } from "../data/terms";
import { usePageMeta } from "../hooks/usePageMeta";

// Odd pieces are the ones that sat between ** marks.
const withBold = (text) =>
  text.split("**").map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part));

function TermsPage() {
  usePageMeta({
    title: "Project Terms | Alpha Yohanna",
    description:
      "The payment, scope, delivery and support terms for working with Alpha Yohanna on a project.",
  });

  return (
    <>
      <PageHeader title="Project terms">
        <p>Please review the terms below before confirming your project.</p>
      </PageHeader>

      <section className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <ol className="border-t-2 border-black">
            {terms.map((term, index) => (
              <li key={index} className="grid grid-cols-[2rem_1fr] gap-x-4 border-b border-black/20 py-6 text-lg leading-relaxed">
                <span aria-hidden="true" className="font-extrabold">{index + 1}</span>
                <span>{withBold(term)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button as={Link} to="/booking" arrow="forward">
              I agree, continue
            </Button>
            <Button as={Link} to="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="bg-butter p-7 lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold tracking-[-0.02em]">Questions first?</h2>
            <p className="mt-5">Email</p>
            <a href={`mailto:${contactInfo.email}`} className="text-link [overflow-wrap:anywhere]">
              {contactInfo.email}
            </a>
            <p className="mt-5">WhatsApp</p>
            <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="text-link">
              {contactInfo.phoneDisplay}
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}

export default TermsPage;
