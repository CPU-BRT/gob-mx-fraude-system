"use client";

import { useState } from "react";
import { GobMxHomeLayout } from "@/components/gobmx/GobMxHomeLayout";
import { GobMxHomeBody } from "@/components/gobmx/GobMxHomeBody";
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
  placeholderBusqueda?: string;
};

export default function PortalConsultaBuscador({
  consultaEndpoint = "/api/caso/consulta",
  placeholderBusqueda = "Ingresa tu CURP y tu clave de acceso",
}: PortalConsultaBuscadorProps) {
  const design = useGobMxDesign();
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

  const searchSlot = (
    <form
      className="gobmx-portal-buscador-row"
      onSubmit={(e) => {
        e.preventDefault();
        buscarFolio();
      }}
    >
      <span className="ui-autocomplete ui-input-buscador">
        <input
          type="text"
          className="ui-inputfield ui-corner-all"
          placeholder={placeholderBusqueda}
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value.toUpperCase())}
          onKeyPress={handleKeyPress}
          maxLength={70}
          aria-label="CURP y clave de acceso"
        />
      </span>
      <button
        type="submit"
        className="ui-button ui-btn-buscar"
        disabled={buscando}
        aria-label="Buscar"
        style={{
          backgroundImage: `url(${design.home.searchButtonIconUrl})`,
        }}
      />
    </form>
  );

  return (
    <GobMxHomeLayout searchSlot={searchSlot} footer={<PiePagina />}>
      {mostrarResultados && (
        <div className="max-w-4xl mx-auto px-4 -mt-2 pb-6">
          {buscando ? (
            <div className="bg-white rounded-xl p-6 text-center shadow-lg border">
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
            <div className="bg-white rounded-xl p-4 md:p-8 shadow-lg border">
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
      <GobMxHomeBody />
    </GobMxHomeLayout>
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
            <p className="text-sm mb-3 font-semibold">Síguenos en</p>
            <div className="flex gap-3 mb-6">
              <GobMxOutboundLink href="https://www.facebook.com/gobmexico" aria-label="Facebook">
                <img
                  src="https://www.gob.mx/resources/img/footer/facebook.png"
                  alt=""
                  width={24}
                  height={22}
                />
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://x.com/GobiernoMX" aria-label="X">
                <img
                  src="https://www.gob.mx/resources/img/footer/twitter.png"
                  alt=""
                  width={25}
                  height={22}
                />
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://www.instagram.com/gobmexico/" aria-label="Instagram">
                <img
                  src="https://www.gob.mx/resources/img/footer/instagram.png"
                  alt=""
                  width={24}
                  height={22}
                />
              </GobMxOutboundLink>
              <GobMxOutboundLink href="https://www.youtube.com/@gobiernodemexico" aria-label="YouTube">
                <img
                  src="https://www.gob.mx/resources/img/footer/youtube.png"
                  alt=""
                  width={24}
                  height={22}
                />
              </GobMxOutboundLink>
            </div>
            <img
              src="https://www.gob.mx/resources/img/footer/079.png"
              alt="079"
              className="max-w-[320px] w-full"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}