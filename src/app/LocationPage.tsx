"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type Lang, type LocationId, locations, ui } from "./content";
import LocationBackground from "./LocationBackground";
import { ArrowIcon, CardShine, FacebookIcon, GhostButton, PrimaryButton, SocialLink, t, useReveal, useTilt } from "./site-ui";

export default function LocationPage({ id, lang }: { id: LocationId; lang: Lang }) {
  const loc = locations[id];
  const accent = "var(--accent)";
  const revealRef = useReveal([lang]);
  const tilt = useTilt(5);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [priceListOpen, setPriceListOpen] = useState(false);
  // where the tapped photo sits on the screen: the viewer grows out of that point
  const [origin, setOrigin] = useState("50% 50%");
  const growFrom = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${Math.round(r.left + r.width / 2)}px ${Math.round(r.top + r.height / 2)}px`);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  useEffect(() => {
    if (!priceListOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPriceListOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [priceListOpen]);

  return (
    <div ref={revealRef}>
      <LocationBackground id={id} />

      {/* BREADCRUMB */}
      <div className="px-8 pt-28">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[1.5px] text-white/50 transition-colors duration-300 hover:text-white/90"
          >
            <ArrowIcon className="h-3.5 w-3.5 rotate-180" />
            {t(ui.backToLocations, lang)}
          </Link>
        </div>
      </div>

      {/* INTRO */}
      <section className="px-8 pb-10 pt-8">
        <div className="mx-auto max-w-6xl" data-reveal>
          <div className="mb-4 text-[12px] uppercase tracking-[3px]" style={{ color: accent, textShadow: "0 0 10px currentColor" }}>
            {loc.brandName}
          </div>
          <h1 className="max-w-2xl text-[30px] md:text-[48px]" style={{ fontFamily: "var(--font-head)" }}>
            {t(loc.introHeading, lang)}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">{t(loc.introLede, lang)}</p>
          <div className="mt-7 flex flex-wrap gap-7 text-[14px] text-white/60">
            <div>
              <b className="mb-1 block font-medium text-white">{t(ui.addressLabel, lang)}</b>
              {t(loc.address, lang)}
            </div>
            <div>
              <b className="mb-1 block font-medium text-white">{t(ui.phoneLabel, lang)}</b>
              {loc.phones.length ? loc.phones.join(" / ") : t(ui.phoneTbc, lang)}
            </div>
            <div>
              <b className="mb-1 block font-medium text-white">{t(ui.hoursLabel, lang)}</b>
              {t(loc.hoursShort, lang)}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      {loc.gallery.length > 0 && (
        <section className="section-glass px-8 py-20">
          <div className="section-divider" />
          <div className="mx-auto max-w-6xl">
            <div data-reveal className="mb-4 text-[12px] uppercase tracking-[3px]" style={{ color: accent, textShadow: "0 0 10px currentColor" }}>
              {t(ui.galleryEyebrow, lang)}
            </div>
            <h2 data-reveal className="max-w-2xl text-[28px] md:text-[42px]" style={{ fontFamily: "var(--font-head)" }}>
              {t(ui.galleryHeading(loc.shortName), lang)}
            </h2>
            <div data-reveal className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4" style={{ gridAutoRows: "170px" }}>
              {loc.gallery.map((g, i) => (
                <div
                  key={i}
                  onClick={g.image ? (e) => { growFrom(e); setLightboxIndex(i); } : undefined}
                  className={`gallery-card relative overflow-hidden rounded ${i === 0 ? "col-span-2 row-span-2" : "col-span-1"} ${g.image ? "cursor-pointer" : ""}`}
                >
                  {g.image ? (
                    <>
                      <img
                        src={g.image}
                        alt={t(g.label, lang)}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 px-3 py-2 text-[11px] uppercase tracking-[1.5px] text-white/80"
                        style={{ background: "linear-gradient(180deg, transparent, rgba(3,4,5,0.85))" }}
                      >
                        {t(g.label, lang)}
                      </div>
                    </>
                  ) : (
                    <div className="glass-panel flex h-full items-center justify-center text-[11px] uppercase tracking-[1.5px] text-white/50 transition-transform duration-500 hover:scale-105">
                      {t(g.label, lang)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHAT'S INCLUDED */}
      <section className="section-glass px-8 py-20">
        <div className="section-divider" />
        <div className="mx-auto max-w-6xl">
          <div data-reveal className="mb-4 text-[12px] uppercase tracking-[3px]" style={{ color: accent, textShadow: "0 0 10px currentColor" }}>
            {t(ui.includedEyebrow, lang)}
          </div>
          <h2 data-reveal className="max-w-2xl text-[28px] md:text-[42px]" style={{ fontFamily: "var(--font-head)" }}>
            {t(ui.includedHeading, lang)}
          </h2>
          <div data-reveal className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {loc.services.map((s, i) => {
              const tone = s.category === "gym" ? "fit" : s.category === "ice" ? "ice" : "spa";
              const badgeClass = tone === "fit" ? "badge-fit" : tone === "ice" ? "badge-ice" : "badge-spa";
              const headingClass = tone === "fit" ? "fit-heading" : tone === "ice" ? "ice-heading" : "spa-heading";
              const badgeLabel =
                s.category === "gym"
                  ? lang === "en" ? "Gym" : "დარბაზი"
                  : s.category === "ice"
                    ? lang === "en" ? "Ice Rink" : "სრიალის ბანი"
                    : lang === "en" ? "Pool" : "აუზი";
              return (
                <div
                  key={i}
                  {...tilt}
                  className={`premium-card tilt-card glass-panel glass-${tone} tone-${tone} group rounded-md p-9 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <span className={`mb-4 inline-block rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[2px] ${badgeClass}`}>
                    {badgeLabel}
                  </span>
                  <h3 className={`mb-2.5 text-[22px] ${headingClass}`}>
                    {t(s.title, lang)}
                  </h3>
                  <p className={`text-[13px] leading-relaxed ${tone === "fit" ? "text-white/70" : "spa-body"}`}>{t(s.desc, lang)}</p>
                  <CardShine />
                </div>
              );
            })}
            {loc.hotel && (
              <div className="premium-card tone-spa glass-panel glass-spa group col-span-1 rounded-md p-9 sm:col-span-2 lg:col-span-3">
                <span className="badge-spa mb-4 inline-block rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[2px]">
                  {lang === "en" ? "Hotel" : "სასტუმრო"}
                </span>
                <h3 className="spa-heading mb-2.5 text-[22px]">{t(loc.hotel.title, lang)}</h3>
                <p className="spa-body max-w-2xl text-[13px] leading-relaxed">{t(loc.hotel.desc, lang)}</p>
                <CardShine />
              </div>
            )}
          </div>
        </div>
        <div className="section-divider" />
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <div data-reveal className="mb-4 text-[12px] uppercase tracking-[3px]" style={{ color: accent, textShadow: "0 0 10px currentColor" }}>
            {t(ui.membershipEyebrow, lang)}
          </div>
          <h2 data-reveal className="max-w-2xl text-[28px] md:text-[42px]" style={{ fontFamily: "var(--font-head)" }}>
            {t(ui.pricingHeading(loc.shortName), lang)}
          </h2>

          {loc.pricingGroups ? (
            <>
              <div data-reveal className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
                {loc.priceListImage && (
                  <button
                    type="button"
                    onClick={(e) => { growFrom(e); setPriceListOpen(true); }}
                    className="glass-panel group relative overflow-hidden rounded-md"
                  >
                    <img src={loc.priceListImage} alt={`${loc.brandName} price list`} className="w-full transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-0 px-4 py-3 text-[12px] uppercase tracking-[1.5px] text-white/70" style={{ background: "linear-gradient(180deg, transparent, rgba(3,4,5,0.85))" }}>
                      {lang === "en" ? "Tap to enlarge" : "დააჭირეთ გასადიდებლად"}
                    </div>
                  </button>
                )}
                <div className="flex flex-col gap-6">
                  {loc.visitorNote && (
                    <div
                      className="glass-panel inline-block self-start rounded-md px-4 py-2.5 text-[13px] leading-relaxed"
                      style={{ color: accent, textShadow: "0 0 8px currentColor" }}
                    >
                      {t(loc.visitorNote, lang)}
                    </div>
                  )}
                  {loc.pricingGroups.map((group, gi) => {
                    const hasPhotos = group.rows.some((r) => r.image);
                    return (
                      <div key={gi} className="premium-card glass-panel group rounded-md p-6 md:p-8">
                        <h3 className="mb-5 text-[18px]" style={{ fontFamily: "var(--font-head)", color: accent, textShadow: "0 0 8px currentColor" }}>
                          {t(group.category, lang)}
                        </h3>
                        {hasPhotos ? (
                          <div className="grid grid-cols-2 gap-4">
                            {group.rows.map((row, ri) => (
                              <div key={ri} className="glass-panel overflow-hidden rounded-md">
                                {row.image && (
                                  <img src={row.image} alt={t(row.tier, lang)} className="h-32 w-full object-cover" />
                                )}
                                <div className="flex items-center justify-between gap-3 p-3 text-[14px]">
                                  <span className="text-white/70">{t(row.tier, lang)}</span>
                                  <span className="font-semibold whitespace-nowrap" style={{ fontFamily: "var(--font-head)" }}>
                                    {row.price}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col divide-y divide-white/10">
                            {group.rows.map((row, ri) => (
                              <div key={ri} className="flex items-center justify-between gap-4 py-3 text-[14px]">
                                <span className="text-white/70">{t(row.tier, lang)}</span>
                                <span className="font-semibold whitespace-nowrap" style={{ fontFamily: "var(--font-head)" }}>
                                  {row.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                        <CardShine />
                      </div>
                    );
                  })}
                </div>
              </div>
              {loc.priceListImage && priceListOpen && (
                <div className="viewer fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6" onClick={() => setPriceListOpen(false)}>
                  <button className="absolute right-6 top-6 z-10 text-[28px] text-white/70 hover:text-white" onClick={() => setPriceListOpen(false)} aria-label="Close">×</button>
                  <div className="viewer-photo" style={{ transformOrigin: origin }}>
                    <img src={loc.priceListImage} alt={`${loc.brandName} price list`} className="max-h-[90vh] max-w-[92vw] rounded-md object-contain" onClick={(e) => e.stopPropagation()} />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div data-reveal className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
                {loc.pricing?.map((p, i) => (
                  <div
                    key={i}
                    className="glass-panel rounded-md p-8 transition-all duration-300 hover:-translate-y-1.5"
                    style={p.accent ? { borderColor: accent } : undefined}
                  >
                    <div className="mb-3.5 text-[12px] uppercase tracking-[2px] text-white/60">{t(p.label, lang)}</div>
                    <div className="mb-1 text-[40px]" style={{ fontFamily: "var(--font-head)" }}>
                      —<span className="text-[14px] font-sans text-white/60">{t(p.unit, lang)}</span>
                    </div>
                    <div className="mb-6 text-[12px] text-white/60">{t(p.note, lang)}</div>
                    <ul className="mb-6 flex flex-col gap-2.5 text-[13px] text-white/60">
                      {p.features.map((f, fi) => (
                        <li key={fi}>— {t(f, lang)}</li>
                      ))}
                    </ul>
                    {p.accent ? (
                      <PrimaryButton href="#contact" className="w-full">
                        {t(ui.contactUs, lang)}
                      </PrimaryButton>
                    ) : (
                      <GhostButton href="#contact" className="w-full">
                        {t(ui.contactUs, lang)}
                      </GhostButton>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* HOURS + CONTACT */}
      <section id="contact" className="px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <div data-reveal className="mb-4 text-[12px] uppercase tracking-[3px]" style={{ color: accent, textShadow: "0 0 10px currentColor" }}>
            {t(ui.hoursContactEyebrow, lang)}
          </div>
          <h2 data-reveal className="max-w-2xl text-[28px] md:text-[42px]" style={{ fontFamily: "var(--font-head)" }}>
            {t(ui.planVisit, lang)}
          </h2>
          <div data-reveal className="mt-10 max-w-md">
            {loc.hoursDetailed.map((h, i) => (
              <div key={i} className="flex justify-between border-b border-white/10 py-4 text-[15px]">
                <span className="text-white/60">{t(h.day, lang)}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>

          {loc.rules && (
            <div data-reveal className="mt-10 max-w-md">
              <b className="mb-3 block text-[15px] font-medium text-white">{t(loc.rulesLabel ?? ui.rulesHeading, lang)}</b>
              <ol className="flex flex-col gap-3 text-[13px] leading-relaxed text-white/60">
                {loc.rules.map((r, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span style={{ color: accent, textShadow: "0 0 8px currentColor" }}>{i + 1}.</span>
                    <span>{t(r, lang)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {loc.notes && (
            <div data-reveal className="mt-10 max-w-md">
              <b className="mb-3 block text-[15px] font-medium text-white">{t(ui.notesHeading, lang)}</b>
              <ul className="flex flex-col gap-2 text-[13px] leading-relaxed text-white/60">
                {loc.notes.map((n, i) => (
                  <li key={i}>— {t(n, lang)}</li>
                ))}
              </ul>
            </div>
          )}

          {loc.poolRules && (
            <div data-reveal className="mt-10 max-w-md">
              <b className="mb-3 block text-[15px] font-medium text-white">{t(ui.poolRulesHeading, lang)}</b>
              <ol className="flex flex-col gap-3 text-[13px] leading-relaxed text-white/60">
                {loc.poolRules.map((r, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span style={{ color: accent, textShadow: "0 0 8px currentColor" }}>{i + 1}.</span>
                    <span>{t(r, lang)}</span>
                  </li>
                ))}
              </ol>
              {loc.poolRulesNote && (
                <p className="mt-3 text-[12px] text-white/50">{t(loc.poolRulesNote, lang)}</p>
              )}
            </div>
          )}

          <div data-reveal className="glass-panel mt-12 flex flex-wrap items-center justify-between gap-6 rounded-md p-8">
            <div className="text-[14px] text-white/60">
              <b className="mb-1 block text-[16px] font-medium text-white">{loc.brandName}</b>
              {t(loc.address, lang)}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {loc.phones[0] && (
                <PrimaryButton href={`tel:${loc.phones[0].replace(/\s/g, "")}`}>
                  {t(ui.navCall, lang)}
                </PrimaryButton>
              )}
              <GhostButton href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t(loc.address, lang))}`}>
                {t(ui.directions, lang)}
              </GhostButton>
              {loc.facebook && (
                <SocialLink href={loc.facebook} label={`Facebook — ${loc.brandName}`}>
                  <FacebookIcon className="h-full w-full" />
                </SocialLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && loc.gallery[lightboxIndex]?.image && (
        <div className="viewer fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6" onClick={() => setLightboxIndex(null)}>
          <button className="absolute right-3 top-5 z-10 px-3 py-1 text-[28px] text-white/70 hover:text-white" onClick={() => setLightboxIndex(null)} aria-label="Close">×</button>
          {lightboxIndex > 0 && (
            <button className="absolute left-0 z-10 px-4 py-3 text-[36px] text-white/60 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] hover:text-white" onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i !== null ? i - 1 : i)); }} aria-label="Previous">‹</button>
          )}
          {lightboxIndex < loc.gallery.length - 1 && (
            <button className="absolute right-0 z-10 px-4 py-3 text-[36px] text-white/60 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] hover:text-white" onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i !== null ? i + 1 : i)); }} aria-label="Next">›</button>
          )}
          <div className="viewer-photo" style={{ transformOrigin: origin }}>
            <img src={loc.gallery[lightboxIndex].image} alt={t(loc.gallery[lightboxIndex].label, lang)} className="max-h-[85vh] max-w-[90vw] rounded-md object-contain" onClick={(e) => e.stopPropagation()} />
          </div>
          <div className="absolute bottom-8 text-[13px] uppercase tracking-[1.5px] text-white/70">{t(loc.gallery[lightboxIndex].label, lang)}</div>
        </div>
      )}
    </div>
  );
}
