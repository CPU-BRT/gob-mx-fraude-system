/** Vista de caso en pantalla (portal público / buscador). */
export type ConsultaCasoVista = {
  folio: string;
  cliente: string;
  tipoFraude: string;
  licenciado: string;
  recuperacion: number;
  indemnizacion: number;
  totalEntregar: number;
  pagoPendiente: number;
  conceptoPago: string;
  numeroCuentaFideicomiso?: string;
  claveInterbancaria?: string;
  institucionBancaria?: string;
  titularCuenta?: string;
  conceptosAdicionales?: { concepto: string; monto: number }[];
  motivoComision?: string;
  porcentaje?: number;
  montoDeposito?: number;
  montoComisionPagar?: number;
};

export type ConsultaApiCobro = {
  motivoComision?: string;
  porcentaje?: number;
  montoDeposito?: number;
  montoComisionPagar?: number;
};

export type ConsultaApiCaso = {
  folio: string;
  cliente: string;
  tipoFraude: string;
  licenciado: string;
  recuperacion: number;
  indemnizacion: number;
  totalEntregar: number;
  pagoPendiente: number;
  conceptoPago: string;
  numeroCuentaFideicomiso?: string;
  claveInterbancaria?: string;
  institucionBancaria?: string;
  titularCuenta?: string;
  conceptosAdicionales?: { concepto: string; monto: number }[];
  cobros?: ConsultaApiCobro[];
};

export type ConsultaApiResponse = {
  caso: ConsultaApiCaso | null;
  error?: string | null;
};