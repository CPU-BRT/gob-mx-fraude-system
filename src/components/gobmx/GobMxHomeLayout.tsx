"use client";

import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { GobMxOutboundLink } from "@/components/gobmx/GobMxOutboundLink";
import { useGobMxDesign } from "@/components/gobmx/GobMxDesignProvider";
import { GOBMX_QUICK_LINKS } from "@/lib/gobmx-design-sync";

export function GobMxHomeLayout({
  searchSlot,
  children,
  footer,
}: {
  searchSlot: ReactNode;
  children?: ReactNode;
  footer: ReactNode;
}) {
  const design = useGobMxDesign();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <main className="gobmx-portal-shell min-h-screen bg-white">
      <section className="gobmx-home-hero">
        <div className="max-w-[1280px] mx-auto px-4 pt-3 pb-2">
          <div className="flex items-center justify-between gap-3">
            <GobMxOutboundLink href="https://www.gob.mx/" className="shrink-0">
              <img
                src={design.logoDesktopUrl}
                alt="Gobierno de México"
                className="hidden md:block h-[72px] w-auto max-w-[200px]"
              />
              <img
                src={design.logoMobileUrl}
                alt="Gobierno de México"
                className="md:hidden h-[34px] w-auto max-w-[95px]"
              />
            </GobMxOutboundLink>
            <nav className="hidden lg:flex items-center gap-1 text-white">
              <GobMxOutboundLink
                href="https://www.gob.mx/tramites"
                className="px-2 py-1 text-[16px] font-semibold hover:underline"
              >
                Trámites
              </GobMxOutboundLink>
              <GobMxOutboundLink
                href="https://www.gob.mx/gobierno"
                className="px-2 py-1 text-[16px] font-semibold hover:underline"
              >
                Gobierno
              </GobMxOutboundLink>
              <GobMxOutboundLink
                href="https://llave.gob.mx/"
                className="px-2 py-1 text-[16px] font-semibold hover:underline flex items-center gap-2"
              >
                Iniciar sesión
                <img
                  src={design.home.llaveLoginIconUrl}
                  alt="Llave MX"
                  className="h-8 w-auto"
                />
              </GobMxOutboundLink>
              <GobMxOutboundLink
                href="https://www.gob.mx/busqueda"
                className="px-2 py-1"
                aria-label="Buscar en gob.mx"
              >
                <img src={design.searchIconUrl} alt="" width={24} height={24} />
              </GobMxOutboundLink>
            </nav>
            <button
              type="button"
              className="lg:hidden p-2"
              aria-label="Menú"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              {menuAbierto ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
          {menuAbierto && (
            <nav className="lg:hidden flex flex-col gap-3 py-4 border-t border-white/20 mt-2">
              <GobMxOutboundLink href="https://www.gob.mx/tramites">Trámites</GobMxOutboundLink>
              <GobMxOutboundLink href="https://www.gob.mx/gobierno">Gobierno</GobMxOutboundLink>
              <GobMxOutboundLink href="https://llave.gob.mx/">Iniciar sesión</GobMxOutboundLink>
            </nav>
          )}
        </div>

        <div className="max-w-[1280px] mx-auto px-4 pb-4 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="pt-4 md:pt-8 pb-2">
              <span className="ui-text-gob-mx block">gob.mx</span>
              <div className="ui-subtext mt-3 flex flex-col">
                <span className="ui-text-segundo-text">Buscador de trámites federales</span>
                <span className="ui-text-segundo-text">y programas sociales</span>
              </div>
            </div>
            <div className="flex justify-center md:justify-end items-end">
              <img
                src={design.home.campaignImageUrl}
                alt=""
                className="max-h-[220px] md:max-h-[320px] w-auto object-contain"
              />
            </div>
          </div>

          <div className="mt-6 md:mt-8 px-1">{searchSlot}</div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 px-1 scrollbar-thin">
            {design.home.quickAccessLabels.map((label) => {
              const href = GOBMX_QUICK_LINKS[label] ?? "https://www.gob.mx/tramites";
              return (
                <GobMxOutboundLink key={label} href={href} className="gobmx-tag-chip shrink-0">
                  {label}
                </GobMxOutboundLink>
              );
            })}
          </div>

          <p className="text-sm md:text-base text-center text-white/95 max-w-4xl mx-auto mt-6 leading-relaxed px-2">
            {design.home.stateNoticeText}
          </p>
        </div>

        <svg className="gobmx-hero-curve" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden>
          <path fill="#ffffff" d="M0,24 C360,56 1080,56 1440,24 L1440,48 L0,48 Z" />
        </svg>
      </section>

      <div className="bg-white">{children}</div>
      {footer}
    </main>
  );
}