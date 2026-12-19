import data from "@content/dashboard-demo.json";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { demoWedding, LOCALE_TAG, pick } from "@/lib/demo";
import { ChartTooltip } from "./ChartTooltip";

/*
 * Chart colours, validated with the dataviz palette checker on a white surface:
 * coming #9E3A57 and can't-come #D9902F pass CVD and normal-vision separation; #D9902F is
 * under 3:1 contrast, so counts are printed on the bars where they fit and every chart
 * has a table view. "Awaiting reply" is the neutral de-emphasis gray.
 */
const C = {
  coming: "#9E3A57",
  notComing: "#D9902F",
  awaiting: "#D9D3CE",
  track: "#F3E4E8",
  grid: "#E7E7E7",
  ink: "#191919",
  ink2: "#666666",
};

type Fn = (typeof data.functions)[number];

export async function DashboardDemo() {
  const locale = await getLocale();
  const t = await getTranslations("dashboardDemo");
  const nf = new Intl.NumberFormat(LOCALE_TAG[locale] ?? "en-IN");
  const pf = new Intl.NumberFormat(LOCALE_TAG[locale] ?? "en-IN", { style: "percent", maximumFractionDigits: 0 });
  const couple = `${pick(demoWedding.bride, locale)} & ${pick(demoWedding.groom, locale)}`;
  const fnName = (id: string) => {
    const ev = demoWedding.events.find((e) => e.id === id);
    return ev ? pick(ev.name, locale) : id;
  };

  const wedding = data.functions.find((f) => f.id === "wedding")!;
  const delivered = data.delivery.find((d) => d.id === "waDelivered")!;
  const read = data.delivery.find((d) => d.id === "waRead")!;
  const maxInvited = Math.max(...data.functions.map((f) => f.yes + f.no + f.pending));
  const axisMax = Math.ceil(maxInvited / 100) * 100;
  const ticks = Array.from({ length: axisMax / 100 + 1 }, (_, i) => i * 100);

  const kpis = [
    { label: t("kpiInvited"), value: nf.format(data.invited), sub: t("kpiInvitedSub") },
    { label: t("kpiDelivered"), value: nf.format(delivered.count), sub: t("kpiDeliveredSub", { pct: pf.format(delivered.count / delivered.of) }) },
    { label: t("kpiRead"), value: nf.format(read.count), sub: t("kpiReadSub", { pct: pf.format(read.count / read.of) }) },
    { label: t("kpiComing"), value: nf.format(wedding.people), sub: t("kpiComingSub", { yes: nf.format(wedding.yes) }) },
  ];

  const segments = (f: Fn) =>
    [
      { key: "coming", count: f.yes, color: C.coming, ink: "#FFFFFF", label: t("coming") },
      { key: "notComing", count: f.no, color: C.notComing, ink: "#0B0B0B", label: t("notComing") },
      { key: "awaiting", count: f.pending, color: C.awaiting, ink: "#0B0B0B", label: t("awaiting") },
    ] as const;

  return (
    <div className="rounded-3xl border border-black/10 bg-[#F7F4F1] p-3 shadow-xl shadow-maroon/10 sm:p-6" style={{ color: C.ink }}>
      {/* App header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-4">
        <p className="font-semibold">{t("header", { couple })}</p>
        <p className="rounded-full border border-black/15 bg-white px-3 py-1 text-xs font-semibold" style={{ color: C.ink2 }}>
          {t("sampleBadge")}
        </p>
      </div>

      {/* KPI row */}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <li key={k.label} className="rounded-2xl bg-white p-4">
            <p className="text-sm" style={{ color: C.ink2 }}>
              {k.label}
            </p>
            <p className="mt-1 font-sans text-3xl font-semibold">{k.value}</p>
            <p className="mt-1 text-xs" style={{ color: C.ink2 }}>
              {k.sub}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.35fr]">
        {/* Delivery: meter list */}
        <Card title={t("deliveryTitle")} sub={t("deliverySub")}>
          <ChartTooltip>
            <ul className="space-y-4">
              {data.delivery.map((d) => {
                const share = d.count / d.of;
                const label = t(`delivery.${d.id}`);
                return (
                  <li key={d.id}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span>{label}</span>
                      <span className="tabular-nums" style={{ color: C.ink2 }}>
                        {t("ofTotal", { count: nf.format(d.count), total: nf.format(d.of) })} · {pf.format(share)}
                      </span>
                    </div>
                    <div
                      className="mt-1.5 h-2.5 rounded-full outline-offset-2"
                      style={{ background: C.track }}
                      tabIndex={0}
                      role="img"
                      aria-label={`${label}: ${pf.format(share)}`}
                      data-tip-value={pf.format(share)}
                      data-tip-label={`${label} · ${t("ofTotal", { count: nf.format(d.count), total: nf.format(d.of) })}`}
                    >
                      <div className="h-full rounded-full" style={{ width: `${share * 100}%`, background: C.coming }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </ChartTooltip>
          <TableView label={t("showTable")}>
            <thead>
              <tr>
                <th scope="col">{t("measure")}</th>
                <th scope="col">{t("countCol")}</th>
                <th scope="col">{t("shareCol")}</th>
              </tr>
            </thead>
            <tbody>
              {data.delivery.map((d) => (
                <tr key={d.id}>
                  <th scope="row">{t(`delivery.${d.id}`)}</th>
                  <td>{t("ofTotal", { count: nf.format(d.count), total: nf.format(d.of) })}</td>
                  <td>{pf.format(d.count / d.of)}</td>
                </tr>
              ))}
            </tbody>
          </TableView>
        </Card>

        {/* Replies by function: stacked bars on one shared axis */}
        <Card title={t("rsvpTitle")} sub={t("rsvpSub")}>
          <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label={t("legend")}>
            {segments(data.functions[0]).map((s) => (
              <li key={s.key} className="flex items-center gap-2" style={{ color: C.ink2 }}>
                <span aria-hidden className="h-3 w-3 rounded-[3px]" style={{ background: s.color }} />
                {s.label}
              </li>
            ))}
          </ul>
          <ChartTooltip>
            <div className="relative">
              {/* gridlines */}
              <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-[6.5rem]">
                {ticks.map((tk) => (
                  <span key={tk} className="absolute inset-y-0 w-px" style={{ left: `${(tk / axisMax) * 100}%`, background: C.grid }} />
                ))}
              </div>
              <ul className="relative space-y-4">
                {data.functions.map((f) => (
                  <li key={f.id} className="flex items-center gap-2">
                    <span className="w-24 shrink-0 text-sm">{fnName(f.id)}</span>
                    <div className="flex h-6 flex-1 items-stretch">
                      <div className="flex h-full gap-[2px]" style={{ width: `${((f.yes + f.no + f.pending) / axisMax) * 100}%` }}>
                        {segments(f).map((s, i, all) => {
                          const share = s.count / (f.yes + f.no + f.pending);
                          const fits = s.count / axisMax >= 0.09;
                          const last = i === all.length - 1;
                          return (
                            <div
                              key={s.key}
                              tabIndex={0}
                              role="img"
                              aria-label={`${fnName(f.id)}, ${s.label}: ${t("households", { count: s.count })}`}
                              data-tip-value={t("households", { count: s.count })}
                              data-tip-label={`${fnName(f.id)} · ${s.label} · ${pf.format(share)}`}
                              className={`flex items-center overflow-visible px-1.5 text-xs font-semibold tabular-nums outline-offset-2 transition-opacity hover:opacity-85 ${last ? "rounded-r-[4px]" : ""}`}
                              style={{ flexGrow: s.count, flexBasis: 0, background: s.color, color: s.ink }}
                            >
                              {fits ? nf.format(s.count) : ""}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              {/* axis */}
              <div aria-hidden className="relative mt-2 ml-[6.5rem] h-4 text-[11px] tabular-nums" style={{ color: C.ink2 }}>
                {ticks.map((tk) => (
                  <span key={tk} className="absolute -translate-x-1/2" style={{ left: `${(tk / axisMax) * 100}%` }}>
                    {nf.format(tk)}
                  </span>
                ))}
              </div>
              <p className="mt-2 ml-[6.5rem] text-[11px]" style={{ color: C.ink2 }}>
                {t("axisLabel")}
              </p>
            </div>
          </ChartTooltip>
          <TableView label={t("showTable")}>
            <thead>
              <tr>
                <th scope="col">{t("function")}</th>
                <th scope="col">{t("coming")}</th>
                <th scope="col">{t("notComing")}</th>
                <th scope="col">{t("awaiting")}</th>
              </tr>
            </thead>
            <tbody>
              {data.functions.map((f) => (
                <tr key={f.id}>
                  <th scope="row">{fnName(f.id)}</th>
                  <td>{nf.format(f.yes)}</td>
                  <td>{nf.format(f.no)}</td>
                  <td>{nf.format(f.pending)}</td>
                </tr>
              ))}
            </tbody>
          </TableView>
        </Card>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.35fr_1fr]">
        <Card title={t("headcountTitle")} sub={t("headcountSub")}>
          <table className="w-full text-left text-sm tabular-nums">
            <thead style={{ color: C.ink2 }}>
              <tr className="border-b" style={{ borderColor: C.grid }}>
                <th scope="col" className="py-2 font-medium">{t("function")}</th>
                <th scope="col" className="py-2 text-right font-medium">{t("people")}</th>
                <th scope="col" className="py-2 text-right font-medium">{t("veg")}</th>
                <th scope="col" className="py-2 text-right font-medium">{t("jain")}</th>
              </tr>
            </thead>
            <tbody>
              {data.functions.map((f) => (
                <tr key={f.id} className="border-b last:border-0" style={{ borderColor: C.grid }}>
                  <th scope="row" className="py-2.5 font-medium">{fnName(f.id)}</th>
                  <td className="py-2.5 text-right font-semibold">{nf.format(f.people)}</td>
                  <td className="py-2.5 text-right">{nf.format(f.veg)}</td>
                  <td className="py-2.5 text-right">{nf.format(f.jain)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title={t("recentTitle")}>
          <ul className="divide-y text-sm" style={{ borderColor: C.grid }}>
            {data.recent.map((r) => (
              <li key={r.family.en + r.event} className="flex items-center justify-between gap-3 py-2.5" style={{ borderColor: C.grid }}>
                <span>
                  <span className="font-medium">{t("family", { name: pick(r.family, locale) })}</span>
                  <span className="block text-xs" style={{ color: C.ink2 }}>
                    {fnName(r.event)} · {t("minutesAgo", { count: r.minutes })}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-right">
                  {r.reply === "yes" ? <ReplyIcon yes /> : <ReplyIcon />}
                  {r.reply === "yes" ? `${t("coming")} · ${t("peopleCount", { count: r.people })}` : t("notComing")}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-4 sm:p-5">
      <h3 className="font-sans text-base font-semibold">{title}</h3>
      {sub && (
        <p className="mb-4 text-xs" style={{ color: C.ink2 }}>
          {sub}
        </p>
      )}
      {!sub && <div className="mb-2" />}
      {children}
    </section>
  );
}

function TableView({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="mt-4 text-sm">
      <summary className="cursor-pointer text-xs font-semibold" style={{ color: C.ink2 }}>
        {label}
      </summary>
      <table className="mt-2 w-full text-left tabular-nums [&_td]:py-1.5 [&_th]:py-1.5 [&_th]:font-medium [&_thead]:text-[#666666]">
        {children}
      </table>
    </details>
  );
}

function ReplyIcon({ yes }: { yes?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke={yes ? C.coming : C.ink2} strokeWidth="2" strokeLinecap="round">
      {yes ? <path d="M3 8.5l3 3 7-7" /> : <path d="M4 4l8 8M12 4l-8 8" />}
    </svg>
  );
}
