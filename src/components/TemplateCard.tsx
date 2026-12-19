import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { localized, type Template } from "@/lib/template-types";
import { DemoLink } from "./DemoLink";
import { TemplatePreview } from "./TemplatePreview";
import type { PageKey } from "./WhatsAppButton";

/** A design in the gallery: the art first, then what it suits. The whole card opens the design page. */
export function TemplateCard({ template, priority }: { template: Template; page?: PageKey; priority?: boolean }) {
  const t = useTranslations("store");
  const locale = useLocale();
  const name = localized(template.name, locale);
  const suits = template.traditions
    .slice(0, 2)
    .map((tr) => t(`options.tradition.${tr}`))
    .join(" · ");

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-cream shadow-sm ring-1 ring-ink/10 transition-[box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-maroon/15">
        <Image
          src={template.poster}
          alt={t("posterAlt", { name })}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 48vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        {template.previewVideo && <TemplatePreview src={template.previewVideo} />}
        {template.demoUrl && (
          <DemoLink
            slug={template.slug}
            location="card"
            className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-center gap-2 rounded-full bg-white/95 px-3 py-2 text-sm font-semibold text-maroon shadow-md backdrop-blur transition-colors hover:bg-white"
          >
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-maroon/50 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-maroon" />
            </span>
            {t("liveDemo")}
          </DemoLink>
        )}
      </div>
      <h3 className="mt-3 font-serif text-lg leading-tight text-ink sm:text-xl">
        {/* Stretched link: the card opens the design page; the demo button sits above it. */}
        <Link href={`/invites/${template.slug}`} className="after:absolute after:inset-0 after:rounded-2xl hover:text-maroon">
          {name}
        </Link>
      </h3>
      <p className="mt-0.5 text-sm text-ink-soft">{suits}</p>
    </article>
  );
}

export function TemplateGrid({ templates, page }: { templates: Template[]; page: PageKey }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
      {templates.map((tpl, i) => (
        <li key={tpl.slug} data-reveal>
          <TemplateCard template={tpl} page={page} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
