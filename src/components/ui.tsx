import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-maroon",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cx("mb-10 max-w-2xl", center && "mx-auto text-center [&>p:first-child]:justify-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        className={cx(
          "font-serif font-semibold text-ink",
          Tag === "h1" ? "text-4xl leading-[1.08] sm:text-5xl" : "text-3xl leading-tight sm:text-4xl",
        )}
      >
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

/** Thin gold rule with a small diamond, used between sections. */
export function GoldDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx("flex items-center justify-center gap-3 text-gold", className)}>
      <span className="h-px w-16 bg-current" />
      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        <path d="M7 0l2.5 7L7 14 4.5 7z" />
      </svg>
      <span className="h-px w-16 bg-current" />
    </div>
  );
}

/** Marks content that is still missing. Shown on purpose so it can't ship unnoticed. */
export function Todo({ children }: { children: ReactNode }) {
  return <span className="todo">TODO: {children}</span>;
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors duration-200";

export const buttonStyles = {
  primary: cx(buttonBase, "bg-maroon text-white hover:bg-maroon-deep"),
  secondary: cx(buttonBase, "border border-maroon/60 bg-transparent text-maroon hover:bg-maroon-tint"),
  light: cx(buttonBase, "bg-bg text-maroon hover:bg-white"),
  whatsapp: cx(buttonBase, "btn-wa"),
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return <Link className={cx(buttonStyles[variant], className)} {...props} />;
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cx("h-5 w-5 shrink-0", className)} fill="none">
      <circle cx="10" cy="10" r="9" className="fill-maroon-tint" />
      <path d="M6 10.5l2.5 2.5L14 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
