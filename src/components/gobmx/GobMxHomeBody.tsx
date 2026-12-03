"use client";

import { GobMxOutboundLink } from "@/components/gobmx/GobMxOutboundLink";
import { useGobMxDesign } from "@/components/gobmx/GobMxDesignProvider";

function CardTramite({
  consulta,
  titulo,
  href,
  arrowIcon,
}: {
  consulta: string;
  titulo: string;
  href: string;
  arrowIcon: string;
}) {
  return (
    <GobMxOutboundLink href={href} className="block no-underline text-white">
      <div className="ui-outputpanel ui-widget ui-cards-consulta-p" style={{ height: "96%" }}>
        <div className="ui-outputpanel ui-widget ui-op-content-contadores flex-1">
          <div className="ui-panelgrid ui-fluid ui-pg-cards-consulta-padding-00 ui-pg-background-cards-01 p-4">
            <label className="ui-outputlabel ui-widget ui-label-consulta block">
              <span className="ui-outputlabel-label">{consulta}</span>
            </label>
            <label className="ui-outputlabel ui-widget ui-label-consulta-text block mt-2">
              <span className="ui-outputlabel-label">{titulo}</span>
            </label>
          </div>
        </div>
        <div className="ui-outputpanel ui-widget ui-op-links-contadores pr-4 pb-2">
          <span className="ui-alineado-links-contadores-001">
            <img src={arrowIcon} alt="" style={{ maxWidth: 23.5, width: "100%" }} />
          </span>
        </div>
      </div>
    </GobMxOutboundLink>
  );
}

export function GobMxHomeBody() {
  const design = useGobMxDesign();

  return (
    <div id="frmHome:opnInfoTramites" className="ui-outputpanel ui-widget pb-10">
      <div
        className="ui-panelgrid ui-fluid max-w-[1280px] mx-auto px-4"
        style={{ margin: "2% auto 0 auto" }}
      >
        <div className="ui-g grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 space-y-3">
            <div className="pg-cards-consulta">
              <CardTramite
                consulta="Consulta"
                titulo="Trámites federales"
                href="https://www.gob.mx/tramites"
                arrowIcon={design.home.arrowIconUrl}
              />
            </div>
            <div className="pg-cards-consulta" style={{ marginTop: 10 }}>
              <CardTramite
                consulta="Consulta"
                titulo="Programas sociales"
                href="https://www.gob.mx/programas"
                arrowIcon={design.home.arrowIconUrl}
              />
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <GobMxOutboundLink
              href="https://www.gob.mx/sus"
              className="ui-panel-reference-sitio block no-underline h-full"
            >
              <div
                className="ui-panelgrid ui-fluid border border-[#ddd] rounded-2xl bg-white h-full shadow-sm"
                style={{ width: "95%", margin: "0 auto" }}
              >
                <div
                  className="flex items-center gap-5 p-4 md:p-6"
                  style={{ alignItems: "center" }}
                >
                  <img
                    src={design.home.credencialImageUrl}
                    alt=""
                    style={{ maxWidth: 87, maxHeight: 139, width: "100%" }}
                  />
                  <div className="ui-pglocal-padding">
                    <label className="ui-texto-panel-reference-sitio block text-sm font-semibold text-gray-800">
                      Credencial de salud
                    </label>
                    <label className="ui-texto-panel-reference-sitio block text-gray-800 mt-2">
                      Tu acceso al Servicio Universal de Salud
                    </label>
                    <span className="ui-btn-pnl-reference-sitio-01 mt-4">Obtener credencial</span>
                  </div>
                </div>
              </div>
            </GobMxOutboundLink>

            <GobMxOutboundLink
              href="https://presidenta.gob.mx/"
              className="ui-panel-reference-sitio block no-underline h-full"
            >
              <div
                className="ui-panelgrid ui-fluid border border-[#ddd] rounded-2xl bg-white h-full shadow-sm p-6"
                style={{ width: "95%", margin: "0 auto" }}
              >
                <label className="ui-texto-panel-reference-sitio block text-gray-800 font-semibold">
                  Actividades y compromisos de la presidenta
                </label>
                <span className="ui-btn-pnl-reference-sitio-02 mt-auto inline-block">
                  presidenta.gob.mx ›
                </span>
              </div>
            </GobMxOutboundLink>

            <div className="md:col-span-2">
              <GobMxOutboundLink
                href="https://www.gob.mx/tramites"
                className="block no-underline"
              >
                <div className="ui-panelgrid border border-[#ddd] rounded-2xl bg-white p-6 shadow-sm w-[97.5%] mx-auto min-h-[90px]">
                  <label className="ui-subtitulo-secciones-home block text-[#161a1d] text-xl font-bold">
                    Relevantes y próximos a vencer
                  </label>
                </div>
              </GobMxOutboundLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}