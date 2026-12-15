import type { ComponentType } from "react";
import { FigmaDesign } from "@/components/service-animations/FigmaDesign";
import { CodeBuild } from "@/components/service-animations/CodeBuild";
import { AppBooking } from "@/components/service-animations/AppBooking";
import { SeoAudit } from "@/components/service-animations/SeoAudit";
import { AiChat } from "@/components/service-animations/AiChat";

/** One looping animation per service, shown in the service page hero. */
const visuals: Record<string, ComponentType> = {
  "web-design": FigmaDesign,
  "web-development": CodeBuild,
  "mobile-apps": AppBooking,
  seo: SeoAudit,
  "ai-development": AiChat,
};

export function ServiceVisual({ slug }: { slug: string }) {
  const Visual = visuals[slug];
  return Visual ? <Visual /> : null;
}
