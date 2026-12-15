import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { getService } from "@/lib/services";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/src/config/site";

type Project = (typeof siteConfig.portfolio)[number];

type Props = {
  project: Project;
  /** "feature" shows a large image panel; "compact" is text only. */
  size?: "feature" | "compact";
  className?: string;
};

export function WorkEntry({ project, size = "compact", className }: Props) {
  const service = getService(project.service);

  return (
    <article className={cn("border-t border-foreground pt-6", className)}>
      {size === "feature" && (
        // TODO: replace with a real project screenshot via next/image.
        <div className="mb-8 flex aspect-[4/3] items-end bg-brand-dark p-6 sm:aspect-[16/10]">
          <span className="font-mono text-xs text-brand-light/70">Project screenshot goes here</span>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span>{service?.name}</span>
        {project.placeholder && <PlaceholderBadge />}
      </div>
      <h3 className={cn("mt-3 font-semibold", size === "feature" ? "text-3xl sm:text-4xl" : "text-2xl")}>
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.client}</p>
      <p className="mt-4 max-w-xl text-muted">{project.summary}</p>
      <p className="mt-4 text-sm">
        <span className="font-semibold">Scope: </span>
        {project.scope}
      </p>
    </article>
  );
}
