import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { cn } from "@/lib/utils";

/**
 * C-mark plus the "CIYA / technologies" wordmark as live text, matching
 * public/ciya-wordmark.png: same blue, bold sans, tagline set underneath.
 */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label={`${siteConfig.name} home`}>
      <Image
        src={siteConfig.logo.svg}
        alt={`${siteConfig.name} logo`}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        preload={priority}
        className="h-10 w-auto"
      />
      <span className="flex flex-col font-[Arial,Helvetica,sans-serif] leading-none font-bold text-brand-logo">
        <span className="text-[1.6rem] tracking-[0.01em]">{siteConfig.shortName}</span>
        <span className="mt-0.5 text-[0.7rem] tracking-[0.06em]">technologies</span>
      </span>
    </Link>
  );
}
