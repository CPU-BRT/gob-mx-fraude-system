"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  rememberPortalForBackNavigation,
  type GobMxDesignManifest,
} from "@/lib/gobmx-design-sync";

const fallbackManifest: GobMxDesignManifest = {
  fetchedAt: "",
  stylesheets: ["https://framework-gb.cdn.gob.mx/assets/styles/main.css"],
  logoDesktopUrl: "https://www.gob.mx/resources/img/logo_gob_mx.png",
  logoMobileUrl: "https://www.gob.mx/resources/img/logo_gob_mx.png",
  searchIconUrl: "https://www.gob.mx/resources/img/search.svg",
  cssVersion: null,
  home: {
    campaignPortraitUrl:
      "https://www.gob.mx/jakarta.faces.resource/home/img-anio-gob.png.xhtml?ln=img&v=1b875a7",
    campaignYearBadgeUrl:
      "https://www.gob.mx/jakarta.faces.resource/home/img-anio.png.xhtml?ln=img&v=1b875a7",
    credencialImageUrl:
      "https://www.gob.mx/jakarta.faces.resource/home/img_credencial.png.xhtml?ln=img&v=1b875a7",
    arrowIconUrl:
      "https://www.gob.mx/jakarta.faces.resource/home/ic-white-right.svg.xhtml?ln=img&v=1b875a7",
    searchButtonIconUrl: "https://www.gob.mx/resources/img/home/Vector.svg",
    grecaPatternUrl: "https://www.gob.mx/resources/img/home/img-greca.svg",
    llaveLoginIconUrl:
      "https://www.gob.mx/jakarta.faces.resource/home/btn-login-llave.svg.xhtml?ln=img&v=1b875a7",
    quickAccessLabels: [
      "CURP",
      "Acta de nacimiento",
      "Pasaporte",
      "Semanas cotizadas del IMSS",
      "Constancia de Situación Fiscal",
    ],
    stateNoticeText:
      "Si tu búsqueda de trámite o programa social es estatal o municipal, es posible que aún no se encuentre en el portal. Estamos trabajando para integrarlos próximamente.",
  },
};

const GobMxDesignContext = createContext<GobMxDesignManifest>(fallbackManifest);

export function useGobMxDesign(): GobMxDesignManifest {
  return useContext(GobMxDesignContext);
}

function injectStylesheets(urls: string[]) {
  for (const href of urls) {
    const id = `gobmx-css-${href.replace(/[^a-zA-Z0-9]/g, "").slice(0, 48)}`;
    if (document.getElementById(id)) continue;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }
}

export function GobMxDesignProvider({ children }: { children: ReactNode }) {
  const [manifest, setManifest] = useState<GobMxDesignManifest>(fallbackManifest);

  useEffect(() => {
    rememberPortalForBackNavigation();
    const onPageShow = (ev: PageTransitionEvent) => {
      if (ev.persisted) rememberPortalForBackNavigation();
    };
    window.addEventListener("pageshow", onPageShow);
    let cancelled = false;
    fetch("/api/gobmx/design-manifest", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: GobMxDesignManifest) => {
        if (cancelled) return;
        setManifest(data);
        injectStylesheets(data.stylesheets);
      })
      .catch(() => {
        injectStylesheets(fallbackManifest.stylesheets);
      });
    return () => {
      cancelled = true;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const value = useMemo(() => manifest, [manifest]);

  return (
    <GobMxDesignContext.Provider value={value}>{children}</GobMxDesignContext.Provider>
  );
}