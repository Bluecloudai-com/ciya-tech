import { PageHero } from "@/components/sections/PageHero";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ContactCta } from "@/components/sections/ContactCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website design, web development, mobile apps, SEO and AI development. A written scope, regular demos, and you own the code.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Design, build, and get found."
        intro="Hire us for one of these or several. Either way you deal with one team and get one plan."
      />
      <ServicesIndex />
      <ProcessTimeline />
      <ContactCta />
    </>
  );
}
