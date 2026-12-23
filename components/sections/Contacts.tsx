"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco, Illustration } from "@/components/ui/Deco";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

export function Contacts() {
  const { t, lang } = useI18n();
  const c = site.contacts;
  const mapHref = c.mapHref[lang];

  const rows = [
    { icon: "round-pushpin", tone: "bg-pink-soft", label: t.contacts.address, value: t.contacts.addressValue, href: mapHref, external: true },
    { icon: "telephone-receiver", tone: "bg-lilac", label: t.contacts.phone, value: c.phoneDisplay, href: c.phoneHref, half: true },
    { icon: "alarm-clock", tone: "bg-mint-soft", label: t.contacts.hours, value: c.hours, half: true },
    { icon: "envelope", tone: "bg-sun-soft", label: t.contacts.email, value: c.email, href: c.emailHref },
    { icon: "camera-with-flash", tone: "bg-pink-soft", label: t.contacts.instagram, value: c.instagramHandle, href: c.instagramHref, external: true },
  ];

  const actions = [
    { label: t.contacts.actions.call, href: c.phoneHref, icon: <Phone size={19} aria-hidden="true" />, cls: "btn-sun" },
    { label: t.contacts.actions.whatsapp, href: c.whatsappHref, icon: <WhatsAppIcon size={20} />, cls: "bg-[#25d366] text-ink shadow-[0_5px_0_#159c4a]", external: true },
    { label: t.contacts.actions.instagram, href: c.instagramHref, icon: <InstagramIcon size={20} />, cls: "bg-[linear-gradient(45deg,#ffd84d,#f58db5_45%,#b660e0)] text-ink shadow-[0_5px_0_#9a4cc4]", external: true },
    { label: t.contacts.actions.email, href: c.emailHref, icon: <Mail size={19} aria-hidden="true" />, cls: "btn-white" },
    { label: t.contacts.actions.map, href: mapHref, icon: <MapPin size={19} aria-hidden="true" />, cls: "btn-white col-span-2", external: true },
  ];

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="section section--screen bg-[linear-gradient(180deg,#f3ebff_0%,#fbeefd_100%)]"
    >
      <Wave color="#fffbef" variant={1} />
      <div className="deco-layer">
        <div className="dots-bg absolute inset-0 opacity-50" />
        <Deco name="cloud" size={128} className="anim-drift left-[3%] top-[10%] w-14 lg:w-20" />
        <Deco name="cloud" size={128} className="anim-drift delay-2 right-[36%] top-[6%] hidden w-14 lg:block" />
        <Deco name="tulip" size={96} className="anim-sway left-[2%] bottom-[4%] hidden w-11 lg:block" />
        <Daisy size={28} className="absolute bottom-[6%] left-[44%] hidden anim-sway lg:block" />
        <Daisy size={22} className="absolute right-[4%] top-[12%] anim-sway delay-1" />
      </div>

      <div className="container-x relative grid items-center gap-5 short:gap-2.5 lg:grid-cols-[1.08fr_1fr] lg:gap-12 xl:gap-16">
        <div>
          <SectionHeading
            id="contacts-title"
            eyebrow={t.contacts.eyebrow}
            title={t.contacts.title}
            className="lg:!mx-0 lg:!text-left"
          />
          <p className="hide-short mt-1.5 text-center text-[0.95rem] text-ink-soft lg:text-left lg:text-[1.05rem]">{t.contacts.text}</p>
          <p data-reveal className="mt-2 text-center text-[0.9rem] font-black text-violet lg:mt-3 lg:text-left lg:text-[1.05rem]">
            {t.brand.fullName}
          </p>
          <ul className="mt-2.5 grid grid-cols-2 gap-1.5 sm:gap-2 lg:mt-4 lg:grid-cols-1 lg:gap-[clamp(6px,1.2svh,12px)]">
            {rows.map((r, i) => {
              const inner = (
                <>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[45%_55%_50%_50%] ${r.tone} lg:h-12 lg:w-12`}>
                    <Deco name={r.icon} size={64} className="!static w-5 lg:w-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.68rem] font-extrabold uppercase tracking-wide text-ink-soft lg:text-[0.78rem]">
                      {r.label}
                    </span>
                    <span className={`block text-[0.88rem] font-extrabold leading-snug text-ink lg:text-[1.02rem] ${r.half ? "whitespace-nowrap text-[0.84rem] min-[400px]:text-[0.88rem]" : "break-words"}`}>
                      {r.value}
                    </span>
                  </span>
                </>
              );
              const cls =
                "flex h-full items-center gap-2.5 rounded-[1.2rem] bg-white/85 p-1.5 short:py-0.5 pr-3 lg:gap-3 lg:rounded-[1.4rem] lg:p-2 shadow-[0_10px_24px_-20px_rgba(57,38,83,.8)] ring-2 ring-white";
              return (
                <li key={i} data-reveal style={{ transitionDelay: `${i * 60}ms` }} className={r.half ? "" : "col-span-2 lg:col-span-1"}>
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${cls} lift hover:ring-lilac`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Открытка с кнопками связи */}
        <div data-reveal className="relative mx-auto w-full max-w-[520px] lg:pt-14">
          <div className="absolute left-1/2 top-0 z-10 hidden w-36 -translate-x-1/2 lg:block" aria-hidden="true">
            <div className="relative aspect-square">
              <Daisy size="100%" petals={14} hollow stroke="#d6c2fb" className="absolute inset-0 anim-spin-slow" />
              <span className="absolute inset-[24%] rounded-full bg-sun" />
              <Illustration name="house-with-garden" alt="" size={256} className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
          <div className="on-violet relative overflow-hidden rounded-[2.6rem_2.6rem_2.6rem_1rem] bg-[linear-gradient(150deg,#9064e3,#6a3fc4)] px-3.5 pb-4 pt-4 short:pb-3 short:pt-2.5 text-center shadow-[0_30px_60px_-30px_rgba(95,59,181,.9)] ring-4 ring-white sm:px-6 lg:px-7 lg:pb-7 lg:pt-[5.5rem]">
            <div className="dots-bg-light pointer-events-none absolute inset-0" aria-hidden="true" />
            <Deco name="butterfly" size={96} className="anim-flutter left-4 top-4 w-9 lg:w-11" />
            <Deco name="honeybee" size={96} className="anim-flutter delay-2 right-4 top-6 w-8 lg:w-10" />
            <p className="text-hand relative text-[1.4rem] leading-none text-sun lg:text-[1.8rem]">{t.contacts.actionsTitle}</p>
            <p className="relative mt-1 hidden text-[0.92rem] font-bold text-white/90 lg:block">
              {c.hours} ·{" "}
              <a href={mapHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-sun">
                {t.contacts.addressShort}
                <span className="sr-only"> ({t.contacts.newTab})</span>
              </a>
            </p>
            <div className="relative mt-3 short:mt-1.5 grid grid-cols-2 gap-2 lg:mt-4 lg:gap-3">
              {actions.map((a, i) => (
                <a
                  key={i}
                  href={a.href}
                  {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`btn !min-h-11 px-2 !py-2 text-[0.86rem] sm:text-[0.95rem] lg:!py-3 ${a.cls}`}
                >
                  {a.icon}
                  <span className="min-w-0">{a.label}</span>
                  {a.external && <span className="sr-only">({t.contacts.newTab})</span>}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
