import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { demoWedding, pick } from "@/lib/demo";

const bubble = "max-w-[88%] rounded-2xl bg-white px-3 py-2 text-[13px] leading-snug text-ink shadow-sm";

/** WhatsApp-style chat screen with the Vivah Sandesh header. */
function ChatScreen({ status, children }: { status: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#F1E9DF]">
      <div className="flex items-center gap-2.5 bg-maroon px-4 pt-8 pb-3 text-white">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-maroon-deep">
          <Image src="/brand/logo-mark.png" alt="" width={240} height={240} className="h-6 w-6" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold">Vivah Sandesh</span>
          <span className="block text-[11px] text-white/75">{status}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2.5 p-3">{children}</div>
    </div>
  );
}

/** A QR-like pattern for the sample entry pass (decorative, it encodes nothing). */
function SamplePass() {
  const n = 21;
  const cells: [number, number][] = [];
  const finder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  // A fixed pseudo-random fill, so every render draws the same pattern.
  let seed = 7;
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const dark = next() < 0.48;
      if (!finder(r, c) && dark) cells.push([r, c]);
    }
  const box = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="currentColor" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="white" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
    </g>
  );
  return (
    <svg aria-hidden viewBox={`0 0 ${n} ${n}`} className="h-36 w-36 text-ink" shapeRendering="crispEdges">
      <rect width={n} height={n} fill="white" />
      {cells.map(([r, c]) => (
        <rect key={`${r}.${c}`} x={c} y={r} width="1" height="1" fill="currentColor" />
      ))}
      {box(0, 0)}
      {box(n - 7, 0)}
      {box(0, n - 7)}
    </svg>
  );
}

/** One sample screen per step of the guest's journey, in the order of how.journey.items. */
export async function guestScreens(): Promise<ReactNode[]> {
  const t = await getTranslations("how.journey.screen");
  const chat = await getTranslations("home.hero.chat");
  const demo = await getTranslations("demo");
  const locale = await getLocale();
  const couple = `${pick(demoWedding.bride, locale)} & ${pick(demoWedding.groom, locale)}`;
  const events = demoWedding.events.map((e) => pick(e.name, locale));

  return [
    // 1. The invite arrives on WhatsApp
    <ChatScreen key="invite" status={chat("status")}>
      <div className={`${bubble} rounded-tl-sm p-1.5`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image src="/templates/pastel-floral.webp" alt="" fill sizes="260px" className="object-cover object-[50%_40%]" />
        </div>
        <p className="px-1.5 pt-2">{chat("invite", { couple })}</p>
        <p className="mt-2 border-t border-ink/10 pt-1.5 text-center font-semibold text-maroon">{chat("open")}</p>
      </div>
    </ChatScreen>,

    // 2. The invite page
    <div key="page" className="flex h-full flex-col bg-[#FBF6EE] text-ink">
      <div className="relative h-[42%] shrink-0">
        <Image src="/templates/royal-palace.webp" alt="" fill sizes="280px" className="object-cover" />
      </div>
      <div className="flex-1 px-5 pt-4 text-center">
        <p className="font-serif text-2xl">{couple}</p>
        <p className="mt-3 text-[11px] font-semibold tracking-[0.18em] text-maroon uppercase">{t("joinUs")}</p>
        <ul className="mt-2 divide-y divide-ink/10 text-left text-[13px]">
          {events.map((name) => (
            <li key={name} className="flex items-center justify-between py-2">
              <span className="font-semibold">{name}</span>
              <span className="rounded-full bg-maroon/10 px-2 py-0.5 text-[11px] font-semibold text-maroon">{t("directions")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>,

    // 3. The reply
    <div key="reply" className="flex h-full flex-col justify-center bg-[#FBF6EE] px-5 text-ink">
      <p className="font-serif text-xl">{demo("rsvpAttending")}</p>
      <ul className="mt-3 space-y-2 text-[13px]">
        {events.map((name, i) => (
          <li key={name} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-sm">
            <span className={`grid h-4 w-4 place-items-center rounded border ${i === 0 ? "border-ink/30" : "border-maroon bg-maroon text-white"}`}>
              {i === 0 ? null : <span className="text-[10px] leading-none">✓</span>}
            </span>
            {name}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] font-semibold">{demo("rsvpGuests")}</p>
      <div className="mt-2 flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/20">−</span>
        <span className="font-serif text-2xl">4</span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/20">+</span>
      </div>
      <p className="mt-5 rounded-full bg-maroon py-2.5 text-center text-sm font-semibold text-white">{demo("rsvpSubmit")}</p>
    </div>,

    // 4. Reminders and the voice call
    <ChatScreen key="remind" status={chat("status")}>
      <div className={`${bubble} rounded-tl-sm`}>
        <span aria-hidden>🔔 </span>
        {chat("reminder")}
      </div>
      <div className="mt-2 rounded-2xl bg-ink px-4 py-5 text-center text-white shadow-lg">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-maroon">
          <Image src="/brand/logo-mark.png" alt="" width={240} height={240} className="h-7 w-7" />
        </span>
        <p className="mt-2 text-sm font-semibold">Vivah Sandesh</p>
        <p className="text-[11px] text-white/70">{chat("call")}</p>
        <div className="mt-4 flex justify-center gap-10">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-lg">✕</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-lg text-ink">✆</span>
        </div>
      </div>
    </ChatScreen>,

    // 5. The entry pass
    <div key="pass" className="on-maroon flex h-full flex-col items-center justify-center bg-maroon px-6 text-center text-white">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-soft uppercase">{chat("pass")}</p>
      <p className="mt-2 font-serif text-2xl">{couple}</p>
      <div className="mt-5 rounded-2xl bg-white p-3">
        <SamplePass />
      </div>
      <p className="mt-4 text-sm font-semibold">{t("passGuests")}</p>
      <p className="text-[12px] text-white/75">{chat("passSub")}</p>
    </div>,

    // 6. Thank you, with highlights
    <ChatScreen key="thanks" status={chat("status")}>
      <div className={`${bubble} rounded-tl-sm p-1.5`}>
        <div className="grid grid-cols-3 gap-1">
          {["#E8B4B8", "#EAD9B0", "#C98FA0", "#F2C14E", "#B8235A", "#8C1D40"].map((c, i) => (
            <span key={c} className={`rounded-md ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`} style={{ background: `linear-gradient(135deg, ${c}, #fff8)` }} />
          ))}
        </div>
        <p className="px-1.5 pt-2">{t("thanks", { couple })}</p>
      </div>
    </ChatScreen>,
  ];
}
