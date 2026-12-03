const GOBMX_HOME = "https://www.gob.mx/";

const FRAMEWORK_CSS =
  "https://framework-gb.cdn.gob.mx/assets/styles/main.css";

const DEFAULT_LOGO = "https://www.gob.mx/resources/img/logo_gob_mx.png";
const DEFAULT_SEARCH_ICON = "https://www.gob.mx/resources/img/search.svg";

export type GobMxDesignManifest = {
  fetchedAt: string;
  stylesheets: string[];
  logoDesktopUrl: string;
  logoMobileUrl: string;
  searchIconUrl: string;
  cssVersion: string | null;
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
  return toAbsoluteGobMx(m[1]);
}

function extractCssVersion(html: string): string | null {
  const m = html.match(/template\.css\.xhtml\?v=([a-f0-9]+)/i);
  return m ? m[1] : null;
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
    };
  } catch {
    return {
      fetchedAt: new Date().toISOString(),
      stylesheets: [FRAMEWORK_CSS],
      logoDesktopUrl: DEFAULT_LOGO,
      logoMobileUrl: DEFAULT_LOGO,
      searchIconUrl: DEFAULT_SEARCH_ICON,
      cssVersion: null,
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