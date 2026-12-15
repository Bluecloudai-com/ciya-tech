import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms that apply when you use the ${siteConfig.name} website.`,
  path: "/terms",
});

// TODO: this is a basic placeholder. Have it reviewed by a legal professional before launch.
export default function TermsPage() {
  return (
    <>
      <PageHero label="Legal" title="Terms of service" intro="Placeholder text. Have this reviewed before launch." />
      <Section>
        <Prose>
          <section>
            <h2>Use of this website</h2>
            <p>
              This website provides information about {siteConfig.name} and our services. You agree to use it lawfully
              and not to interfere with its operation or security.
            </p>
          </section>
          <section>
            <h2>Project work</h2>
            <p>
              Any project we undertake is governed by a separate written agreement or statement of work, which takes
              precedence over these terms.
            </p>
          </section>
          <section>
            <h2>Intellectual property</h2>
            <p>
              Content on this website, including text, graphics and logos, belongs to {siteConfig.name} unless stated
              otherwise and may not be reused without permission.
            </p>
          </section>
          <section>
            <h2>Liability</h2>
            <p>
              Information on this website is provided in good faith but without warranty. We are not liable for any
              loss arising from reliance on it.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              Questions about these terms? Email{" "}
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
