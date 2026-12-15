import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

export const metadata = pageMetadata({
  title: "Contact us",
  description: "Tell us about your website, app, SEO or AI project. We reply within two business days with questions and next steps.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const details = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { label: "Location", value: contact.address },
    { label: "Hours", value: contact.hours },
  ];

  return (
    <>
      <PageHero
        label="Contact"
        title="Tell us what you're building."
        intro="A few lines is enough. We reply within two business days, usually with a couple of questions and a time for a call."
      />
      <Section>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-sm font-normal tracking-normal text-muted">Or reach us directly</h2>
            <dl className="mt-6 border-b border-border">
              {details.map(({ label, value, href }) => (
                <div key={label} className="border-t border-border py-4">
                  <dt className="font-mono text-xs text-muted">{label}</dt>
                  <dd className="mt-1 text-lg">
                    {href ? (
                      <a href={href} className="underline decoration-1 underline-offset-4 hover:decoration-2">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="text-3xl font-semibold">Project details</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
