import { Link, useParams } from "react-router-dom";
import { visualRegistry } from "../components/featuredProducts/visualRegistry";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { getFeaturedProduct } from "../data/featuredProducts";
import { usePageMeta } from "../hooks/usePageMeta";
import NotFoundPage from "./NotFoundPage";

function CaseStudySection({ title, children }) {
  return (
    <section className="grid gap-4 border-t border-black/20 py-10 md:grid-cols-12 md:gap-8 md:py-14">
      <h2 className="text-title font-bold md:col-span-4">{title}</h2>
      <div className="max-w-2xl text-lg leading-relaxed text-muted md:col-span-8">{children}</div>
    </section>
  );
}

function CaseStudy({ product }) {
  usePageMeta({
    title: `${product.name} | Alpha Yohanna`,
    description: product.tagline,
  });
  const Visual = visualRegistry[product.theme];

  return (
    <>
      <PageHeader title={product.name}>
        <p>{product.tagline}</p>
        <p className="mt-5 text-base font-semibold">
          {product.category}. {product.platform}, in development.
        </p>
      </PageHeader>

      <div className="bg-black px-5 py-14 text-cream md:py-20">
        <Visual />
      </div>

      <div className="shell py-16 md:py-24">
        <CaseStudySection title="The problem">
          <p>{product.problem}</p>
        </CaseStudySection>

        <CaseStudySection title="The idea">
          <p>{product.idea}</p>
        </CaseStudySection>

        <CaseStudySection title="The product">
          <p>{product.product}</p>
        </CaseStudySection>

        <CaseStudySection title="How it works">
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-black">
            {product.howItWorks.map((step) => (
              <li key={step} className="pl-2">{step}</li>
            ))}
          </ol>
        </CaseStudySection>

        <CaseStudySection title="Key features">
          <ul className="list-disc space-y-2 pl-6 marker:text-black">
            {product.features.map((feature) => (
              <li key={feature} className="pl-2">{feature}</li>
            ))}
          </ul>
        </CaseStudySection>

        <CaseStudySection title="Technology">
          <p>{product.tech.join(", ")}</p>
        </CaseStudySection>

        <CaseStudySection title="Vision">
          <p>{product.vision}</p>
        </CaseStudySection>

        <div className="flex flex-wrap gap-4 border-t border-black/20 pt-12">
          <Button as={Link} to="/#contact" arrow="forward">
            Talk to Me About This
          </Button>
          <Button as={Link} to="/#work" variant="outline">
            See Selected Work
          </Button>
        </div>
      </div>
    </>
  );
}

function ProductCaseStudyPage() {
  const { slug } = useParams();
  const product = getFeaturedProduct(slug);

  return product ? <CaseStudy product={product} /> : <NotFoundPage />;
}

export default ProductCaseStudyPage;
