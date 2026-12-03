"use client";

import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { GobMxOutboundLink } from "@/components/gobmx/GobMxOutboundLink";
import { useGobMxDesign } from "@/components/gobmx/GobMxDesignProvider";

export function GobMxPortalShell({
  children,
  hero,
}: {
  children?: ReactNode;
  hero: ReactNode;
}) {
  const design = useGobMxDesign();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <main className="gobmx-portal-shell min-h-screen bg-[#f8f8f8]">
      <header className="adyt-background-header bg-[#611232]">
        <div className="adyt-max-content-header container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <GobMxOutboundLink href="https://www.gob.mx/" className="flex items-center shrink-0">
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
          <nav className="hidden md:flex items-center gap-2 text-white">
            <GobMxOutboundLink
              href="https://www.gob.mx/tramites"
              className="px-2 text-[16px] font-semibold hover:underline"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
            >
              Trámites
            </GobMxOutboundLink>
            <GobMxOutboundLink
              href="https://www.gob.mx/gobierno"
              className="px-2 text-[16px] font-semibold hover:underline"
              style={{ fontFamily: "'Noto Sans', sans-serif" }}
            >
              Gobierno
            </GobMxOutboundLink>
            <GobMxOutboundLink
              href="https://www.gob.mx/busqueda"
              className="px-2 opacity-90 hover:opacity-100"
              aria-label="Buscar en gob.mx"
            >
              <img src={design.searchIconUrl} alt="" className="h-6 w-6" width={24} height={24} />
            </GobMxOutboundLink>
          </nav>
        </div>
      </header>

      <div className="md:hidden bg-[#9b7b30] text-white">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="font-medium text-sm">Menú</span>
          <button onClick={() => setMenuAbierto(!menuAbierto)} className="p-1" type="button">
            {menuAbierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {menuAbierto && (
          <div className="bg-[#8a6d2a] px-4 py-3 border-t border-[#7d6227]">
            <nav className="flex flex-col gap-3">
              <GobMxOutboundLink href="https://www.gob.mx/tramites" className="hover:underline text-sm">
                Trámites
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://www.gob.mx/gobierno" className="hover:underline text-sm">
                Gobierno
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://www.gob.mx/" className="hover:underline text-sm">
                Inicio
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://datos.gob.mx/" className="hover:underline text-sm">
                Datos
              </GobMxOutboundLink>
            </nav>
          </div>
        )}
      </div>

      <nav className="hidden md:block bg-[#f0f0f0] border-b border-gray-300">
        <div className="container mx-auto px-4 flex justify-center">
          <ul className="flex items-center justify-center gap-6 py-3 text-sm text-gray-700">
            {[
              ["Inicio", "https://www.gob.mx/"],
              ["Trámites", "https://www.gob.mx/tramites"],
              ["Gobierno", "https://www.gob.mx/gobierno"],
              ["Participa", "https://participa.gob.mx/"],
              ["Datos", "https://datos.gob.mx/"],
            ].map(([label, href]) => (
              <li key={href}>
                <GobMxOutboundLink href={href} className="hover:text-[#691a34] font-medium">
                  {label}
                </GobMxOutboundLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {hero}
      {children}
    </main>
  );
}