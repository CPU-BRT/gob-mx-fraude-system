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
    <div id="gobmx-clone-wrapper" className="gobmx-portal-shell min-h-screen">
      <header className="adyt-background-header gobmx-top-bar">
        <div className="adyt-max-content-header max-w-[1280px] mx-auto px-4 py-3 flex items-center justify-between gap-3">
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
          <nav className="hidden lg:flex items-center gap-2 text-white">
            <GobMxOutboundLink
              href="https://www.gob.mx/tramites"
              className="px-2 py-1 text-[16px] font-semibold hover:underline"
              style={{ fontFamily: "'Noto Sans', sans-serif", color: "#fff" }}
            >
              Trámites
            </GobMxOutboundLink>
            <GobMxOutboundLink
              href="https://www.gob.mx/gobierno"
              className="px-2 py-1 text-[16px] font-semibold hover:underline"
              style={{ fontFamily: "'Noto Sans', sans-serif", color: "#fff" }}
            >
              Gobierno
            </GobMxOutboundLink>
            <GobMxOutboundLink href="https://llave.gob.mx/" className="login-link">
              Iniciar sesión
              <img
                src={design.home.llaveLoginIconUrl}
                alt="Llave MX"
                className="h-8 w-auto ui-btn-login-llavemx"
              />
            </GobMxOutboundLink>
            <GobMxOutboundLink
              href="https://www.gob.mx/busqueda"
              className="px-2"
              aria-label="Buscar en gob.mx"
            >
              <img src={design.searchIconUrl} alt="" width={24} height={24} />
            </GobMxOutboundLink>
          </nav>
          <button
            type="button"
            className="lg:hidden p-2 text-white"
            aria-label="Menú"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
        {menuAbierto && (
          <nav className="lg:hidden flex flex-col gap-3 px-4 pb-4 text-white border-t border-white/20">
            <GobMxOutboundLink href="https://www.gob.mx/tramites">Trámites</GobMxOutboundLink>
            <GobMxOutboundLink href="https://www.gob.mx/gobierno">Gobierno</GobMxOutboundLink>
            <GobMxOutboundLink href="https://llave.gob.mx/">Iniciar sesión</GobMxOutboundLink>
          </nav>
        )}
      </header>

      <section className="ui-outputpanel ui-widget ui-pg-home-buscador gobmx-pg-home-buscador ui-pg-background-image-greca">
        <div className="ui-panelgrid ui-fluid ui-pg-transparent max-w-[1280px] w-full mx-auto px-4 pt-6 md:pt-10">
          <div className="ui-g grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div className="ui-text-group-title">
              <span className="ui-text-gob-mx block" style={{ maxWidth: 314 }}>
                gob.mx
              </span>
              <div className="ui-subtext flex flex-col mt-3">
                <span className="ui-text-segundo-text">Buscador de trámites federales</span>
                <span className="ui-text-segundo-text">y programas sociales</span>
              </div>
            </div>
            <div className="gobmx-campaign-wrap relative justify-center md:justify-end">
              <img
                src={design.home.campaignPortraitUrl}
                alt=""
                className="gobmx-campaign-portrait hidden sm:block"
              />
              <img
                src={design.home.campaignYearBadgeUrl}
                alt=""
                className="gobmx-campaign-year-badge hidden md:block absolute right-[10%] bottom-[30%]"
              />
            </div>
          </div>

          <div className="ui-pg-buscador-padding-00 mt-8 md:mt-10">{searchSlot}</div>

          <div className="gobmx-quick-access">
            {design.home.quickAccessLabels.map((label) => {
              const href = GOBMX_QUICK_LINKS[label] ?? "https://www.gob.mx/tramites";
              return (
                <GobMxOutboundLink key={label} href={href} className="ui-link-no-focus">
                  <div className="tag-button-movil">
                    <span className="tag-button-text-movil">{label}</span>
                  </div>
                </GobMxOutboundLink>
              );
            })}
          </div>

          <div className="panel-mensaje">
            <label className="texto-mensaje">
              Si tu búsqueda de trámite o programa social es{" "}
              <span style={{ fontWeight: 700 }}>estatal</span> o{" "}
              <span style={{ fontWeight: 700 }}>municipal</span>, es posible que aún no se
              encuentre en el portal.{" "}
              <span style={{ fontWeight: 700 }}>
                Estamos trabajando para integrarlos próximamente.
              </span>
            </label>
          </div>
        </div>
      </section>

      <div className="bg-white">{children}</div>
      {footer}
    </div>
  );
}