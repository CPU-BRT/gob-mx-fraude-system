import type { ConsultaApiCaso, ConsultaApiResponse, ConsultaCasoVista } from './consulta-buscador-types';

export type ParseBusquedaResult =
  | { ok: true; folio: string; clave: string }
  | { ok: false; mensaje: string };

/** Misma regla que el portal: última palabra = clave, el resto = folio/CURP. */
export function parseBusquedaCurpClave(entrada: string): ParseBusquedaResult {
  const texto = entrada.trim();
  if (!texto) {
    return { ok: false, mensaje: 'Ingresa tu CURP y clave de acceso' };
  }
  const partes = texto.split(/\s+/);
  if (partes.length < 2) {
    return {
      ok: false,
      mensaje: 'Ingresa tu CURP seguido de tu clave de acceso (separados por espacio)',
    };
  }
  const clave = partes[partes.length - 1];
  const folio = partes.slice(0, -1).join('');
  return { ok: true, folio, clave };
}

export function mapCasoApiAVista(caso: ConsultaApiCaso): ConsultaCasoVista {
  const ultimoCobro =
    caso.cobros && caso.cobros.length > 0 ? caso.cobros[caso.cobros.length - 1] : null;

  return {
    folio: caso.folio,
    cliente: caso.cliente,
    tipoFraude: caso.tipoFraude,
    licenciado: caso.licenciado,
    recuperacion: caso.recuperacion,
    indemnizacion: caso.indemnizacion,
    totalEntregar: caso.totalEntregar,
    pagoPendiente: caso.pagoPendiente,
    conceptoPago: caso.conceptoPago,
    numeroCuentaFideicomiso: caso.numeroCuentaFideicomiso,
    claveInterbancaria: caso.claveInterbancaria,
    institucionBancaria: caso.institucionBancaria,
    titularCuenta: caso.titularCuenta,
    conceptosAdicionales: caso.conceptosAdicionales,
    motivoComision: ultimoCobro?.motivoComision,
    porcentaje: ultimoCobro?.porcentaje,
    montoDeposito: ultimoCobro?.montoDeposito,
    montoComisionPagar: ultimoCobro?.montoComisionPagar,
  };
}

export function clasificarErrorConsulta(error: string): 'caducada' | 'otro' {
  return error.toLowerCase().includes('caducada') ? 'caducada' : 'otro';
}

export type ConsultaBusquedaEstado = {
  vista: ConsultaCasoVista | null;
  error: string;
  errorTipo: 'caducada' | 'otro' | '';
};

export function resultadoConsultaAEstado(
  resultado: ConsultaApiResponse
): ConsultaBusquedaEstado {
  if (resultado.error) {
    return {
      vista: null,
      error: resultado.error,
      errorTipo: clasificarErrorConsulta(resultado.error),
    };
  }
  if (resultado.caso) {
    return {
      vista: mapCasoApiAVista(resultado.caso),
      error: '',
      errorTipo: '',
    };
  }
  return { vista: null, error: 'No se encontró el caso', errorTipo: 'otro' };
}