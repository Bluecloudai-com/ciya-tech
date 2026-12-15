import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { companyNav, legalNav, serviceNav, type NavItem } from "@/lib/navigation";
import { siteConfig } from "@/src/config/site";

/** Current year, cached for a day so the page can stay prerendered. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-brand-light/75 hover:text-brand-light hover:underline underline-offset-4";

function LinkColumn({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <h2 className="font-mono text-xs tracking-wide text-brand-light/60 uppercase">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-brand-dark text-brand-light">
      <Container className="grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-10 font-display text-3xl leading-tight font-semibold sm:text-4xl">
            Have a project in mind?
            <br />
            <a href={`mailto:${contact.email}`} className="text-brand-moonstone underline decoration-1 underline-offset-8 hover:decoration-2">
              {contact.email}
            </a>
          </p>
          <address className="mt-8 space-y-1 text-sm text-brand-light/75 not-italic">
            <p>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
                {contact.phone}
              </a>
            </p>
            <p>{contact.address}</p>
            <p>{contact.hours}</p>
          </address>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
          <LinkColumn title="Services" items={serviceNav} />
          <LinkColumn title="Company" items={companyNav} />
          {/* <div>
            <h2 className="font-mono text-xs tracking-wide text-brand-light/60 uppercase">Elsewhere</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div> */}
        </div>
      </Container>

      <div className="border-t border-brand-light/15">
        <Container className="flex flex-col gap-3 py-6 text-xs text-brand-light/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {siteConfig.name}
          </p>
          <ul className="flex gap-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
