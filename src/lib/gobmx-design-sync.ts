const GOBMX_HOME = "https://www.gob.mx/";

const FRAMEWORK_CSS =
  "https://framework-gb.cdn.gob.mx/assets/styles/main.css";

const DEFAULT_LOGO = "https://www.gob.mx/resources/img/logo_gob_mx.png";
const DEFAULT_SEARCH_ICON = "https://www.gob.mx/resources/img/search.svg";

export type GobMxHomeContent = {
  campaignPortraitUrl: string;
  campaignYearBadgeUrl: string;
  credencialImageUrl: string;
  arrowIconUrl: string;
  searchButtonIconUrl: string;
  grecaPatternUrl: string;
  llaveLoginIconUrl: string;
  quickAccessLabels: string[];
  stateNoticeText: string;
};

export type GobMxDesignManifest = {
  fetchedAt: string;
  stylesheets: string[];
  logoDesktopUrl: string;
  logoMobileUrl: string;
  searchIconUrl: string;
  cssVersion: string | null;
  home: GobMxHomeContent;
};

export const GOBMX_QUICK_LINKS: Record<string, string> = {
  CURP: "https://www.gob.mx/curp",
  "Acta de nacimiento": "https://www.gob.mx/actanacimiento",
  Pasaporte: "https://www.gob.mx/tramites/ficha/pasaporte-mexicano/96",
  "Semanas cotizadas del IMSS":
    "https://www.gob.mx/tramites/ficha/consulta-semanas-cotizadas-del-imss/155",
  "Constancia de Situación Fiscal":
    "https://www.gob.mx/tramites/ficha/constancia-de-situacion-fiscal-para-personas-fisicas/287",
};

function toAbsoluteGobMx(href: string): string {
  if (href.startsWith("http://") || href.startsWith("https://")) return href;
  if (href.startsWith("//")) return `https:${href}`;
  if (href.startsWith("/")) return `${GOBMX_HOME.replace(/\/$/, "")}${href}`;
  return href;
}

function extractStylesheets(html: string): string[] {
  const urls = new Set<string>([FRAMEWORK_CSS]);
  const re = /<link[^>]+rel=["']stylesheet["'][^>]*>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    const tag = match[0];
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = toAbsoluteGobMx(hrefMatch[1]);
    if (href.includes(".css")) urls.add(href);
  }
  const fw = [...urls].filter((u) => u.includes("framework-gb.cdn.gob.mx"));
  const gob = [...urls].filter(
    (u) => u.includes("www.gob.mx") || u.includes("gob.mx/jakarta")
  );
  const rest = [...urls].filter(
    (u) => !fw.includes(u) && !gob.includes(u)
  );
  return [...fw, ...gob, ...rest].slice(0, 24);
}

function extractAsset(html: string, pattern: RegExp, fallback: string): string {
  const m = html.match(pattern);
  if (!m) return fallback;
  return toAbsoluteGobMx(m[1]).replace(/&amp;/g, "&");
}

function extractCssVersion(html: string): string | null {
  const m = html.match(/template\.css\.xhtml\?v=([a-f0-9]+)/i);
  return m ? m[1] : null;
}

const V = "1b875a7";
const J = (p: string) =>
  `https://www.gob.mx/jakarta.faces.resource/home/${p}.xhtml?ln=img&v=${V}`;

const DEFAULT_HOME: GobMxHomeContent = {
  campaignPortraitUrl: J("img-anio-gob.png"),
  campaignYearBadgeUrl: J("img-anio.png"),
  credencialImageUrl: J("img_credencial.png"),
  arrowIconUrl: J("ic-white-right.svg"),
  searchButtonIconUrl: "https://www.gob.mx/resources/img/home/Vector.svg",
  grecaPatternUrl: "https://www.gob.mx/resources/img/home/img-greca.svg",
  llaveLoginIconUrl: J("btn-login-llave.svg"),
  quickAccessLabels: Object.keys(GOBMX_QUICK_LINKS),
  stateNoticeText:
    "Si tu búsqueda de trámite o programa social es estatal o municipal, es posible que aún no se encuentre en el portal. Estamos trabajando para integrarlos próximamente.",
};

function extractHomeContent(html: string): GobMxHomeContent {
  const campaignPortraitUrl = extractAsset(
    html,
    /id="frmHome:imgAnioGob"[^>]+src="([^"]+)"/i,
    DEFAULT_HOME.campaignPortraitUrl
  );
  const campaignYearBadgeUrl = extractAsset(
    html,
    /id="frmHome:imgAnioGobText"[^>]+src="([^"]+)"/i,
    DEFAULT_HOME.campaignYearBadgeUrl
  );
  const credencialImageUrl = extractAsset(
    html,
    /id="frmHome:imgCrdencial"[^>]+src="([^"]+)"/i,
    DEFAULT_HOME.credencialImageUrl
  );
  const arrowIconUrl = extractAsset(
    html,
    /src="(\/jakarta\.faces\.resource\/home\/ic-white-right\.svg[^"]*)"/i,
    DEFAULT_HOME.arrowIconUrl
  );
  const llaveLoginIconUrl = extractAsset(
    html,
    /src="(\/jakarta\.faces\.resource\/home\/btn-login-llave\.svg[^"]*)"/i,
    DEFAULT_HOME.llaveLoginIconUrl
  );
  const quickAccessLabels = [
    ...html.matchAll(/tag-button-text-movil">([^<]+)/g),
  ].map((m) => m[1].trim());
  const noticeMatch = html.match(/panel-mensaje[\s\S]*?ui-outputlabel-label">([\s\S]*?)<\/span>/i);
  let stateNoticeText = DEFAULT_HOME.stateNoticeText;
  if (noticeMatch) {
    stateNoticeText = noticeMatch[1]
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  return {
    campaignPortraitUrl,
    campaignYearBadgeUrl,
    credencialImageUrl,
    arrowIconUrl,
    searchButtonIconUrl: DEFAULT_HOME.searchButtonIconUrl,
    grecaPatternUrl: DEFAULT_HOME.grecaPatternUrl,
    llaveLoginIconUrl,
    quickAccessLabels: quickAccessLabels.length ? quickAccessLabels : DEFAULT_HOME.quickAccessLabels,
    stateNoticeText,
  };
}

export async function fetchGobMxDesignManifest(): Promise<GobMxDesignManifest> {
  try {
    const res = await fetch(GOBMX_HOME, {
      headers: {
        Accept: "text/html",
        "User-Agent": "PortalGobMX-DesignSync/1.0 (+https://portal-gob-mx-tramites.vercel.app)",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`gob.mx HTTP ${res.status}`);
    const html = await res.text();

    const logoPattern =
      /src="(\/resources\/img\/logo_gob_mx\.png[^"]*)"/i;

    return {
      fetchedAt: new Date().toISOString(),
      stylesheets: extractStylesheets(html),
      logoDesktopUrl: extractAsset(html, logoPattern, DEFAULT_LOGO),
      logoMobileUrl: extractAsset(html, logoPattern, DEFAULT_LOGO),
      searchIconUrl: extractAsset(
        html,
        /src="(\/resources\/img\/search\.svg[^"]*)"/i,
        DEFAULT_SEARCH_ICON
      ),
      cssVersion: extractCssVersion(html),
      home: extractHomeContent(html),
    };
  } catch {
    return {
      fetchedAt: new Date().toISOString(),
      stylesheets: [FRAMEWORK_CSS],
      logoDesktopUrl: DEFAULT_LOGO,
      logoMobileUrl: DEFAULT_LOGO,
      searchIconUrl: DEFAULT_SEARCH_ICON,
      cssVersion: null,
      home: DEFAULT_HOME,
    };
  }
}

export const GOBMX_PORTAL_RETURN_KEY = "gobmx_portal_return_v1";

export function rememberPortalForBackNavigation(): void {
  if (typeof window === "undefined") return;
  try {
    const url = `${window.location.origin}${window.location.pathname}`;
    sessionStorage.setItem(GOBMX_PORTAL_RETURN_KEY, url);
  } catch {
    /* ignore */
  }
}