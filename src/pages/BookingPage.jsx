import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { bookingDetails, bookingSteps } from "../data/bookingSteps";
import { usePageMeta } from "../hooks/usePageMeta";

const CALENDLY_URL = "https://calendly.com/alphayohanna33/new-meeting";

function BookButton() {
  return (
    <Button as="a" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" arrow="external">
      Book a Call Now
    </Button>
  );
}

function BookingPage() {
  usePageMeta({
    title: "Book a Call | Alpha Yohanna",
    description:
      "Book a short call with Alpha Yohanna to talk through your project and work out the right next step.",
  });

  return (
    <>
      <PageHeader
        title="Book a call"
        actions={
          <>
            <BookButton />
            <Button as={Link} to="/" variant="outline">
              Back to Home
            </Button>
          </>
        }
      >
        <p>
          A short consultation to talk through your project and work out the
          right next step.
        </p>
      </PageHeader>

      <section className="shell grid gap-14 py-20 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-section font-extrabold">How the call works</h2>
          <dl className="mt-10 max-w-md border-t-2 border-black">
            {bookingDetails.map(({ label, value }) => (
              <div key={label} className="flex gap-6 border-b border-black/20 py-4 text-lg">
                <dt className="w-24 shrink-0 font-bold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <ol className="border-t-2 border-black">
            {bookingSteps.map(({ title, description }, index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-black/20 py-7 sm:grid-cols-[4rem_1fr]">
                <span aria-hidden="true" className="text-title font-extrabold">{index + 1}</span>
                <div>
                  <h3 className="text-title font-bold">{title}</h3>
                  <p className="mt-2 max-w-lg text-lg leading-relaxed text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <BookButton />
            <Link to="/terms" className="text-link">
              Review the project terms
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default BookingPage;
