import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { contactInfo } from "../data/siteData";
import { usePageMeta } from "../hooks/usePageMeta";

const terms = [
  <>
    A <strong>50% upfront, non-refundable payment</strong> is
    required to start the project. The remaining balance is paid at agreed
    milestones after approval.
  </>,
  <>
    The project includes <strong>one meeting per week</strong>.
    Additional meetings may incur extra charges.
  </>,
  <>
    Work will follow the agreed project scope. Extra features, major changes,
    or additional revisions may require extra time and payment.
  </>,
  <>
    Timely feedback and approvals help keep the project on schedule. Delays
    may extend the delivery timeline.
  </>,
  <>
    If the project is cancelled, payments made are non-refundable, and
    completed work beyond the last paid milestone must be paid for.
  </>,
  <>
    Only paid work will be delivered. Ownership of the final project
    transfers to the client after full payment.
  </>,
  <>
    <strong>7–14 days of free post-launch support</strong> is
    included for bug fixes and minor adjustments. New features or ongoing
    maintenance will be billed separately.
  </>,
  <>
    Important approvals and project communication should be made through
    <strong> WhatsApp or email</strong>.
  </>,
  <>
    By making the initial payment, the client confirms they have read and
    agreed to these terms.
  </>,
];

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
                <span>{term}</span>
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
