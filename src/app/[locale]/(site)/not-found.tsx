import { useTranslations } from "next-intl";
import { ButtonLink, Container } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <p className="font-serif text-6xl font-semibold text-maroon">404</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">{t("title")}</h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">{t("body")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">{t("home")}</ButtonLink>
        <WhatsAppButton page="other" location="404" />
      </div>
    </Container>
  );
}
