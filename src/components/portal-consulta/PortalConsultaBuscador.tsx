"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { GobMxPortalShell } from "@/components/gobmx/GobMxPortalShell";
import { GobMxOutboundLink } from "@/components/gobmx/GobMxOutboundLink";
import { useGobMxDesign } from "@/components/gobmx/GobMxDesignProvider";
import { consultarCasoEnServidor } from "@/app/lib/consulta-buscador-api";
import {
  parseBusquedaCurpClave,
  resultadoConsultaAEstado,
} from "@/app/lib/consulta-buscador-logic";
import type { ConsultaCasoVista } from "@/app/lib/consulta-buscador-types";

type PortalConsultaBuscadorProps = {
  /** Ruta del API; por defecto la del portal actual */
  consultaEndpoint?: string;
  tituloHero?: string;
  placeholderBusqueda?: string;
};

export default function PortalConsultaBuscador({
  consultaEndpoint = "/api/caso/consulta",
  tituloHero = "Portal de Consulta de Trámites",
  placeholderBusqueda = "Ingresa tu CURP y tu clave de acceso",
}: PortalConsultaBuscadorProps) {
  const [busqueda, setBusqueda] = useState("");
  const [casoEncontrado, setCasoEncontrado] = useState<ConsultaCasoVista | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [error, setError] = useState("");
  const [errorTipo, setErrorTipo] = useState<"caducada" | "otro" | "">("");
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const buscarFolio = async () => {
    const parsed = parseBusquedaCurpClave(busqueda);
    if (!parsed.ok) {
      setError(parsed.mensaje);
      setErrorTipo("otro");
      setCasoEncontrado(null);
      setMostrarResultados(true);
      return;
    }

    setBuscando(true);
    setError("");
    setErrorTipo("");
    setCasoEncontrado(null);
    setMostrarResultados(false);

    try {
      const resultado = await consultarCasoEnServidor(
        parsed.folio,
        parsed.clave,
        consultaEndpoint
      );
      const estado = resultadoConsultaAEstado(resultado);

      if (estado.error) {
        setError(estado.error);
        setErrorTipo(estado.errorTipo);
        setMostrarResultados(true);
      } else if (estado.vista) {
        setCasoEncontrado(estado.vista);
        setMostrarResultados(true);
      }
    } catch (err) {
      console.error(err);
      setError("Error al buscar el caso");
      setErrorTipo("otro");
      setMostrarResultados(true);
    }

    setBuscando(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      buscarFolio();
    }
  };

  const cerrarResultados = () => {
    setMostrarResultados(false);
    setBusqueda("");
    setCasoEncontrado(null);
    setError("");
    setErrorTipo("");
  };

  return (
    <GobMxPortalShell
      hero={
        <section className="bg-gradient-to-b from-[#3d4f5f] via-[#5a6d7a] to-[#7a8a95] text-white py-12 md:py-24 pb-24 md:pb-32 relative">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-5xl font-bold text-center mb-6 md:mb-12">
            {tituloHero}
          </h1>

          <div className="max-w-3xl mx-auto px-4 md:px-0">
            <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden">
              <div className="pl-5 pr-2 py-4 md:py-5 flex items-center justify-center">
                <Search className="h-5 w-5 md:h-6 md:w-6 text-gray-500" />
              </div>
              <Input
                type="text"
                placeholder={placeholderBusqueda}
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value.toUpperCase())}
                onKeyPress={handleKeyPress}
                className="flex-1 border-0 text-gray-700 text-base md:text-lg px-2 py-4 md:py-5 focus-visible:ring-0 placeholder:text-gray-400 bg-transparent"
                maxLength={70}
              />
              <button
                type="button"
                onClick={buscarFolio}
                disabled={buscando}
                className="mr-3 px-6 py-3 bg-[#611232] text-white rounded-full hover:bg-[#4d0f28] transition-colors font-medium"
              >
                {buscando ? "..." : "Buscar"}
              </button>
            </div>
          </div>

          {mostrarResultados && (
            <div className="max-w-3xl mx-auto mt-6 px-2 md:px-0">
              {buscando ? (
                <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                  <p className="text-gray-600">Buscando...</p>
                </div>
              ) : error ? (
                <div
                  className={`border-l-4 p-4 rounded-lg ${
                    errorTipo === "caducada"
                      ? "bg-red-50 border-red-500"
                      : "bg-yellow-50 border-yellow-500"
                  }`}
                >
                  <p
                    className={`font-medium ${
                      errorTipo === "caducada" ? "text-red-700" : "text-yellow-700"
                    }`}
                  >
                    {errorTipo === "caducada" ? "Clave de acceso caducada" : error}
                  </p>
                  {errorTipo === "caducada" && (
                    <p className="text-red-600 text-sm mt-2">
                      Solicita una nueva clave de acceso a tu asesor.
                    </p>
                  )}
                </div>
              ) : casoEncontrado ? (
                <div className="bg-white rounded-xl p-4 md:p-8 shadow-2xl">
                  <div className="flex justify-between items-start mb-4 md:mb-6">
                    <h3 className="text-xl md:text-2xl font-bold text-[#611232]">Resultados</h3>
                    <button
                      type="button"
                      onClick={cerrarResultados}
                      className="text-2xl font-bold text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </div>

                  <ResultadosCasoGrid caso={casoEncontrado} />
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>
      }
    >
      <EstadisticasDecorativas />
      <SeccionCategorias />
      <SeccionBasesDatos />
      <PiePagina />
    </GobMxPortalShell>
  );
}

function ResultadosCasoGrid({ caso }: { caso: ConsultaCasoVista }) {
  const muestraComision =
    caso.motivoComision &&
    caso.motivoComision !== "SIN MOTIVO" &&
    caso.porcentaje &&
    caso.porcentaje > 0 &&
    caso.montoComisionPagar &&
    caso.montoComisionPagar > 0;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        <div className="bg-gradient-to-br from-[#611232] to-[#7a3a50] text-white rounded-lg p-3 md:p-4 shadow-sm">
          <p className="text-xs md:text-sm text-white/80 mb-1">FOLIO:</p>
          <p className="text-lg md:text-xl font-bold">{caso.folio}</p>
        </div>
        <div className="bg-[#2c8e3c] text-white rounded-lg p-3 md:p-4 shadow-sm">
          <p className="text-xs md:text-sm text-white/90 mb-1">NOMBRE:</p>
          <p className="text-sm md:text-base font-semibold text-white">
            {caso.cliente?.replace(/APELLIDOS:\s*/gi, " ").replace(/\s+/g, " ").trim()}
          </p>
        </div>
        <CampoResultado etiqueta="TIPO DE FRAUDE:" valor={caso.tipoFraude} />
        <CampoResultado etiqueta="LICENCIADO:" valor={caso.licenciado} />
        <CampoResultado
          etiqueta="RECUPERACIÓN:"
          valor={`$${caso.recuperacion?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}
          destacado
        />
        <CampoResultado
          etiqueta="INDEMNIZACIÓN:"
          valor={`$${caso.indemnizacion?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}
          destacado
        />
        <CampoResultado
          etiqueta="TOTAL A ENTREGAR:"
          valor={`$${caso.totalEntregar?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}
          destacado
        />
        <CampoResultado
          etiqueta="PAGO PENDIENTE:"
          valor={`$${caso.pagoPendiente?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}
          destacado
        />
        <CampoResultado etiqueta="CONCEPTO DE PAGO:" valor={caso.conceptoPago} />
      </div>

      {muestraComision && (
        <div className="mt-6 bg-blue-50 rounded-xl p-4 md:p-6 border-2 border-blue-300">
          <h4 className="text-lg font-bold text-blue-900 mb-4">Datos de Comisión</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border border-blue-200 md:col-span-2">
              <p className="text-xs text-blue-700 mb-1">MOTIVO DE COMISIÓN:</p>
              <p className="text-base font-bold text-gray-800">{caso.motivoComision}</p>
            </div>
            <MotionNumero etiqueta="PORCENTAJE:" valor={`${caso.porcentaje}%`} />
            {caso.montoDeposito !== undefined && caso.montoDeposito > 0 && (
              <MotionNumero
                etiqueta="MONTO DE DEPÓSITO:"
                valor={`$${caso.montoDeposito.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`}
              />
            )}
            <div className="bg-green-100 rounded-lg p-3 border-2 border-green-500 md:col-span-2">
              <p className="text-xs text-green-700 mb-1">MONTO DE COMISIÓN A PAGAR:</p>
              <p className="text-2xl font-bold text-green-700">
                $
                {caso.montoComisionPagar?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}{" "}
                MXN
              </p>
            </div>
          </div>
        </div>
      )}

      {caso.conceptosAdicionales && caso.conceptosAdicionales.length > 0 && (
        <div className="mt-6 bg-purple-50 rounded-xl p-4 md:p-6 border-2 border-purple-300">
          <h4 className="text-lg font-bold text-purple-900 mb-4">Conceptos Adicionales</h4>
          <div className="space-y-2">
            {caso.conceptosAdicionales.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white rounded-lg p-3 border border-purple-200"
              >
                <span className="font-medium text-gray-800">{item.concepto}</span>
                <span className="font-bold text-purple-700">
                  ${item.monto?.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 bg-amber-50 rounded-xl p-4 md:p-6 border-2 border-amber-300">
        <h4 className="text-lg font-bold text-amber-900 mb-4">Cuenta única de fideicomiso</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <FideicomisoCampo etiqueta="NÚMERO DE CUENTA:" valor={caso.numeroCuentaFideicomiso} />
          <FideicomisoCampo etiqueta="CLABE INTERBANCARIA:" valor={caso.claveInterbancaria} />
          <FideicomisoCampo etiqueta="INSTITUCIÓN BANCARIA:" valor={caso.institucionBancaria} />
          <FideicomisoCampo etiqueta="TITULAR:" valor={caso.titularCuenta} />
        </div>
        <p className="mt-4 bg-white rounded-lg p-4 border border-amber-300 text-sm md:text-base font-bold text-amber-950 leading-relaxed">
          Toda aportación realizada a cuentas de personas físicas, ajenas a la cuenta del
          fideicomiso del gobierno de México, no serán acreditadas para la recuperación del titular.
        </p>
      </div>
    </>
  );
}

function CampoResultado({
  etiqueta,
  valor,
  destacado,
}: {
  etiqueta: string;
  valor: string;
  destacado?: boolean;
}) {
  return (
    <div className="bg-gray-50 rounded-lg p-3 md:p-4 shadow-sm border">
      <p className="text-xs md:text-sm text-gray-600 mb-1">{etiqueta}</p>
      <p
        className={`text-sm md:text-base font-semibold text-gray-800 ${destacado ? "text-base md:text-lg font-bold" : ""}`}
      >
        {valor}
      </p>
    </div>
  );
}

function MotionNumero({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="bg-white rounded-lg p-3 border border-blue-200">
      <p className="text-xs text-blue-700 mb-1">{etiqueta}</p>
      <p className="text-base font-bold text-gray-800">{valor}</p>
    </div>
  );
}

function FideicomisoCampo({ etiqueta, valor }: { etiqueta: string; valor?: string }) {
  return (
    <div className="bg-white rounded-lg p-3 border border-amber-200">
      <p className="text-xs text-amber-700 mb-1">{etiqueta}</p>
      <p className="text-base font-bold text-gray-800">{valor || "No especificado"}</p>
    </div>
  );
}

function EstadisticasDecorativas() {
  return (
    <div className="relative z-10 -mt-16 md:-mt-20 pb-8 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {[
            { n: "2200", label: "Visualizaciones de datos", href: "https://datos.gob.mx/visualizador" },
            { n: "6285", label: "Bases de datos", href: "https://datos.gob.mx/dataset" },
            { n: "184", label: "Instituciones", href: "https://datos.gob.mx/organization" },
            { n: "28", label: "Categorías", href: "https://datos.gob.mx/group" },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-2xl p-6 md:p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center min-h-[180px]"
            >
              <p className="text-4xl md:text-5xl font-bold text-[#333] mb-4">{card.n}</p>
              <GobMxOutboundLink
                href={card.href}
                className="bg-[#611232] text-white text-xs md:text-sm px-4 py-3 rounded-md hover:bg-[#4d0f28] transition-colors font-medium text-center whitespace-nowrap"
              >
                {card.label}
              </GobMxOutboundLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeccionCategorias() {
  const cats = [
    { slug: "agricultura", name: "Agricultura", count: "139", icon: "agricultura.svg" },
    { slug: "cultura", name: "Cultura", count: "187", icon: "cultura.svg" },
    { slug: "deporte", name: "Deporte", count: "10", icon: "deporte.svg" },
    { slug: "derechos_humanos", name: "Derechos humanos", count: "58", icon: "derechos-humanos.svg" },
    { slug: "ciencia_tecnologia", name: "Ciencia y tecnología", count: "194", icon: "ciencia.svg" },
    { slug: "catalogo_datos", name: "Catálogo de datos", count: "5", icon: "catalogos.svg" },
  ];
  return (
    <section className="bg-white py-8 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-3xl font-bold text-center text-[#333] mb-8 md:mb-10">
          Consulta por categoría
        </h2>
        <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
          {cats.map((c) => (
            <GobMxOutboundLink
              key={c.slug}
              href={`https://datos.gob.mx/group/${c.slug}`}
              className="flex items-center gap-4 group p-3 md:p-0 bg-gray-50 md:bg-transparent rounded-lg"
            >
              <div className="w-14 h-14 flex items-center justify-center flex-shrink-0">
                <img src={`/icons/${c.icon}`} alt={c.name} className="w-12 h-12" />
              </div>
              <div>
                <p className="font-semibold text-[#611232] underline decoration-[#611232]">{c.name}</p>
                <p className="text-sm text-gray-500">{c.count} Bases de datos</p>
              </div>
            </GobMxOutboundLink>
          ))}
        </div>
        <div className="text-center mt-8 md:mt-10">
          <GobMxOutboundLink
            href="https://datos.gob.mx/group/"
            className="inline-block bg-[#611232] text-white text-base px-10 py-4 rounded-md hover:bg-[#4d0f28] transition-colors font-semibold w-full md:w-auto max-w-md"
          >
            Ver todas las categorías
          </GobMxOutboundLink>
        </div>
      </div>
    </section>
  );
}

function SeccionBasesDatos() {
  return (
    <section className="bg-[#f0f0f0] py-8 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-3xl font-bold text-center text-[#333] mb-8 md:mb-10">
          Bases de datos más utilizadas
        </h2>
        <div className="flex flex-col md:flex-row md:justify-center gap-0 max-w-5xl mx-auto">
          {[
            {
              title: "Reporte de salarios brutos y netos de la nómina",
              href: "https://datos.gob.mx/dataset/reporte_salarios_brutos_netos_nomina",
            },
            {
              title: "Puestos y vacantes SESNA",
              href: "https://datos.gob.mx/dataset/puestos_vacantes_sesna",
            },
            {
              title: "Padrón de proveedores y contratistas SESNA",
              href: "https://datos.gob.mx/dataset/padron_proveedores_contratistas_sesna",
            },
          ].map((item, i) => (
            <div
              key={item.href}
              className={`bg-transparent p-6 text-center flex-1 ${i < 2 ? "md:border-r md:border-[#A57F2C]" : ""} ${i === 1 ? "border-t border-b md:border-t-0 md:border-b-0 border-[#A57F2C]" : ""}`}
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <img src="/icons/gobierno.svg" alt="" className="w-12 h-12" />
              </div>
              <p className="font-semibold text-gray-800 mb-4">{item.title}</p>
              <GobMxOutboundLink
                href={item.href}
                className="inline-block bg-[#611232] text-white text-sm px-5 py-2 rounded hover:bg-[#4d0f28] transition-colors"
              >
                Ver más
              </GobMxOutboundLink>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 md:mt-10">
          <GobMxOutboundLink
            href="https://historico.datos.gob.mx/"
            className="text-[#611232] underline font-medium inline-flex items-center gap-1"
          >
            Consulta el archivo histórico de los datos
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </GobMxOutboundLink>
        </div>
      </div>
    </section>
  );
}

function PiePagina() {
  const design = useGobMxDesign();
  return (
    <footer className="bg-[#611232] text-white py-8 md:py-12 pg-footer-gobmx">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:grid md:grid-cols-4 gap-8">
          <div className="text-center md:text-left">
            <img
              src={design.logoDesktopUrl}
              alt="Gobierno de México"
              className="h-14 md:h-16 mb-4 mx-auto md:mx-0 max-w-[45%]"
            />
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <GobMxOutboundLink href="https://datos.gob.mx/" className="hover:underline">
                  Datos
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink href="https://www.gob.mx/publicaciones" className="hover:underline">
                  Publicaciones
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink
                  href="https://consultapublicamx.plataformadetransparencia.org.mx/vut-web/faces/view/consultaPublica.xhtml#inicio"
                  className="hover:underline"
                >
                  Portal de Obligaciones de Transparencia
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink
                  href="https://www.gob.mx/pnt"
                  className="hover:underline"
                >
                  PNT
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink href="http://www.inai.org.mx/" className="hover:underline">
                  INAI
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink href="https://alertadores.buengobierno.gob.mx/" className="hover:underline">
                  Alerta
                </GobMxOutboundLink>
              </li>
              <li>
                <GobMxOutboundLink href="https://sidec.funcionpublica.gob.mx/" className="hover:underline">
                  Denuncia
                </GobMxOutboundLink>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">¿Qué es gob.mx?</h3>
            <p className="text-sm mb-4">
              Es el portal único de trámites, información y participación ciudadana.{" "}
              <GobMxOutboundLink href="https://www.gob.mx/que-es-gobmx" className="underline">
                Leer más
              </GobMxOutboundLink>
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">
              <GobMxOutboundLink href="https://sidec.buengobierno.gob.mx/#!/" className="hover:underline">
                Denuncia contra servidores públicos
              </GobMxOutboundLink>
            </h3>
          </div>
        </div>
      </div>
    </footer>
  );
}