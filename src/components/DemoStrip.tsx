import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { localized } from "@/lib/template-types";
import { getTemplates } from "@/lib/templates";
import { DemoLink } from "./DemoLink";

/** The designs that have a working demo invite, as small phones you can tap open. */
export async function DemoStrip({ location }: { location: string }) {
  const locale = await getLocale();
  const t = await getTranslations("store");
  const demos = (await getTemplates()).filter((tpl) => tpl.demoUrl);

  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
      {demos.map((tpl) => {
        const name = localized(tpl.name, locale);
        return (
          <li key={tpl.slug} className="w-[62vw] shrink-0 snap-center sm:w-auto" data-reveal>
            <DemoLink slug={tpl.slug} location={location} className="group block">
              <span className="relative block aspect-[9/16] overflow-hidden rounded-[1.6rem] border-[6px] border-ink bg-ink shadow-lg">
                <Image
                  src={tpl.poster}
                  alt={t("posterAlt", { name })}
                  fill
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 62vw"
                  className="rounded-[1.1rem] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-3 bottom-3 rounded-full bg-white/95 px-3 py-1.5 text-center text-sm font-semibold text-maroon shadow">
                  {t("liveDemo")}
                </span>
              </span>
            </DemoLink>
            <Link href={`/invites/${tpl.slug}`} className="mt-3 block text-center font-serif text-xl font-semibold hover:text-maroon">
              {name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
