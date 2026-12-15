import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { PageHeroSkeleton } from "@/components/sections/PageHeroSkeleton";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { Faq } from "@/components/sections/Faq";
import { ContactCta } from "@/components/sections/ContactCta";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { NumberTile } from "@/components/ui/NumberTile";
import { getService, services } from "@/lib/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.name, description: service.intro, path: `/services/${slug}` });
}

type Params = PageProps<"/services/[slug]">["params"];

/**
 * The slug is read inside <Suspense> (in ServiceContent), not here. That keeps
 * the page shell free of URL data, so every service link reuses one instant
 * prefetch and only the service-specific content streams in. Each slug is
 * still prerendered at build time via generateStaticParams.
 */
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<PageHeroSkeleton back={{ href: "/services", label: "Back to services" }} />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <PageHero
        label={`Services / ${service.name}`}
        title={service.headline}
        intro={service.intro}
        aside={<ServiceVisual slug={service.slug} />}
        back={{ href: "/services", label: "Back to services" }}
      >
        <ButtonLink href="/contact" className="mt-10">
          Contact us
        </ButtonLink>
      </PageHero>

      <Section labelledBy="included-heading">
        <SectionHeader id="included-heading" index="01" label="What's included" title="What you get." />
        <ol className="mt-16 grid gap-x-16 sm:grid-cols-2 lg:ml-[25%]">
          {service.offerings.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-5 border-t border-border py-6">
              <NumberTile index={i} size="sm" />
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="how-heading">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-sm text-muted">02 / How we run it</p>
            <h2 id="how-heading" className="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl">
              Four steps, in this order.
            </h2>
            <ol className="mt-12 space-y-8">
              {service.process.map((step, i) => (
                <li key={step} className="grid grid-cols-[3.5rem_1fr] items-center gap-5">
                  <NumberTile index={i} />
                  <span className="text-lg">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside aria-labelledby="tools-heading" className="lg:col-span-4 lg:col-start-9">
            <h2 id="tools-heading" className="font-mono text-sm font-normal tracking-normal text-muted">
              Tools we use for this
            </h2>
            <ul className="mt-6 border-b border-border">
              {service.technologies.map((tech) => (
                <li key={tech} className="border-t border-border py-3 font-medium">
                  {tech}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Faq faqs={service.faqs} index="03" />
      <ContactCta />
    </>
  );
}
