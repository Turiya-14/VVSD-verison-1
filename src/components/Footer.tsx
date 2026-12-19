import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { moreItems, navItems } from "@/lib/nav";
import { site } from "@/lib/site";
import { LogoMark } from "./Header";
import { Container, Todo } from "./ui";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const a = site.address;

  return (
    <footer className="on-maroon mt-auto bg-maroon-deep text-white/85">
      <div aria-hidden className="h-1 bg-[repeating-linear-gradient(90deg,var(--color-gold)_0_14px,transparent_14px_22px)] opacity-70" />
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-10 w-10" />
            <span className="font-serif text-2xl font-semibold text-white">Vivah Sandesh</span>
          </div>
          <p className="mt-4 max-w-xs leading-relaxed">{t("blurb")}</p>
          <WhatsAppButton page="other" location="footer" className="mt-6 !px-5 !py-2.5 text-sm" />
        </div>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold-soft">{t("explore")}</h2>
          <ul className="space-y-2.5">
            <li><Link className="hover:text-white" href="/">{tNav("home")}</Link></li>
            {[...navItems, ...moreItems].map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={item.href}>{tNav(item.key)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold-soft">{t("policies")}</h2>
          <ul className="space-y-2.5">
            <li><Link className="hover:text-white" href="/privacy">{t("privacy")}</Link></li>
            <li><Link className="hover:text-white" href="/terms">{t("terms")}</Link></li>
            <li><Link className="hover:text-white" href="/refunds">{t("refunds")}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold-soft">{t("reachUs")}</h2>
          <ul className="space-y-2.5 leading-relaxed">
            <li>{site.phone ? <a className="hover:text-white" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> : <Todo>{t("todoPhone")}</Todo>}</li>
            <li>{site.email ? <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a> : <Todo>{t("todoEmail")}</Todo>}</li>
            <li>
              {a ? (
                <address className="not-italic">{a.street}, {a.locality}, {a.city} {a.postalCode}, {a.region}</address>
              ) : (
                <Todo>{t("todoAddress")}</Todo>
              )}
            </li>
            <li>
              <a className="hover:text-white" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram @vivahsandesh</a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© Vivah Sandesh. {t("rights")}</p>
          <p>
            GSTIN: {site.gstin ?? <Todo>{t("todoGst")}</Todo>} · {t("pricesNote")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
