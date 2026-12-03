import type { ConsultaApiCaso } from '@/app/lib/consulta-buscador-types';
import type { Caso } from '@/app/lib/caso-model';

/** Caso ficticio solo para previsualizar el diseño del buscador (clon sin datos reales). */
const CASO_VISTA_PREVIA: ConsultaApiCaso = {
  folio: 'VISTA-PREVIA',
  cliente: 'NOMBRES: EJEMPLO APELLIDOS: DE INTERFAZ',
  tipoFraude: 'Simulacro de interfaz',
  licenciado: 'Lic. Plantilla',
  recuperacion: 1000,
  indemnizacion: 500,
  totalEntregar: 1500,
  pagoPendiente: 0,
  conceptoPago: 'Solo demostración de diseño',
  numeroCuentaFideicomiso: '0000000000',
  claveInterbancaria: '000000000000000000',
  institucionBancaria: 'Institución de ejemplo',
  titularCuenta: 'Fideicomiso de ejemplo',
  conceptosAdicionales: [{ concepto: 'Concepto de prueba', monto: 100 }],
  cobros: [
    {
      motivoComision: 'CERTIFICACIÓN PLD/FT',
      porcentaje: 10,
      montoDeposito: 5000,
      montoComisionPagar: 500,
    },
  ],
};

export async function buscarCasoConClaveMock(
  folio: string,
  claveIngresada: string
): Promise<{ caso: Caso | null; error: string | null }> {
  const folioLimpio = folio.trim().toUpperCase();
  const clave = claveIngresada.trim().toUpperCase();

  if (folioLimpio.length < 3) {
    return { caso: null, error: 'Folio inválido' };
  }

  if (clave === 'CADUCA') {
    return { caso: null, error: 'Clave de acceso caducada' };
  }

  if (folioLimpio === 'VISTA-PREVIA' && clave === 'UI00') {
    return { caso: CASO_VISTA_PREVIA as unknown as Caso, error: null };
  }

  return {
    caso: null,
    error:
      'No hay datos en este entorno. Implementa tu consulta en src/server/consulta-proveedor.ts',
  };
}