"use client";

import { GobMxOutboundLink } from "@/components/gobmx/GobMxOutboundLink";

export function GobMxHomeBody() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 py-8 md:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <GobMxOutboundLink href="https://www.gob.mx/tramites" className="gobmx-card-tramite group">
            <div>
              <p className="label-consulta">Consulta</p>
              <p className="label-titulo mt-2">Trámites federales</p>
            </div>
            <span className="self-end text-2xl opacity-90">›</span>
          </GobMxOutboundLink>
          <GobMxOutboundLink
            href="https://www.gob.mx/programas"
            className="gobmx-card-tramite group"
          >
            <div>
              <p className="label-consulta">Consulta</p>
              <p className="label-titulo mt-2">Programas sociales</p>
            </div>
            <span className="self-end text-2xl opacity-90">›</span>
          </GobMxOutboundLink>
        </div>

        <div className="lg:col-span-4">
          <GobMxOutboundLink
            href="https://www.gob.mx/sus"
            className="gobmx-card-blanca flex flex-col h-full hover:border-[#611232]/30"
          >
            <p className="text-sm text-gray-600 mb-2">Tu acceso al</p>
            <p className="text-lg font-bold text-[#611232] mb-4">
              Servicio Universal de Salud
            </p>
            <span className="mt-auto inline-block w-fit bg-[#611232] text-white text-sm px-4 py-2 rounded-md">
              Obtener credencial
            </span>
          </GobMxOutboundLink>
        </div>

        <div className="lg:col-span-4">
          <GobMxOutboundLink
            href="https://presidenta.gob.mx/"
            className="gobmx-card-blanca flex flex-col h-full hover:border-[#611232]/30"
          >
            <p className="text-lg font-bold text-gray-900 mb-4">
              Actividades y compromisos de la presidenta
            </p>
            <span className="mt-auto inline-flex items-center gap-1 text-[#611232] font-semibold">
              presidenta.gob.mx <span aria-hidden>›</span>
            </span>
          </GobMxOutboundLink>
        </div>

        <div className="lg:col-span-12">
          <GobMxOutboundLink
            href="https://www.gob.mx/tramites"
            className="gobmx-card-blanca block min-h-[120px] hover:border-[#611232]/30"
          >
            <p className="text-xl font-bold text-gray-900">Relevantes y próximos a vencer</p>
          </GobMxOutboundLink>
        </div>
      </div>
    </div>
  );
}