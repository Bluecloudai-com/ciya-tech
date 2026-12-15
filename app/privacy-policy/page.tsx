import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  path: "/privacy-policy",
});

// TODO: basic placeholder. Have it reviewed by a legal professional for the
// laws that apply to you (e.g. POPIA, GDPR) before launch.
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero label="Legal" title="Privacy policy" intro="Placeholder text. Have this reviewed before launch." />
      <Section>
        <Prose>
          <section>
            <h2>Information we collect</h2>
            <p>
              When you use our contact form we collect your name, email address, optional phone number, the service
              you are interested in and your message.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              We use this information only to respond to your enquiry and to provide the services you request. We do
              not sell your personal information.
            </p>
          </section>
          <section>
            <h2>Storage and security</h2>
            <p>
              We take reasonable technical and organisational measures to protect your information and keep it only
              as long as needed for the purposes above.
            </p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>
              You may ask to access, correct or delete your personal information at any time by emailing{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </Prose>
      </Section>
    </>
  );
}
