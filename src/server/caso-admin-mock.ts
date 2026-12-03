/**
 * Persistencia en memoria para clon / desarrollo sin Firestore ni datos reales.
 * Se reinicia al reiniciar el servidor.
 */
import type { Caso, ClaveAcceso } from '@/app/lib/caso-model';
import { sanitizeForDatabase, sanitizeString, validateCasoData } from '@/app/lib/security';

const store = new Map<string, Caso>();

function sanitizeCaso(caso: Caso): Caso {
  return {
    ...caso,
    folio: sanitizeForDatabase(caso.folio.toUpperCase()),
    cliente: sanitizeString(caso.cliente),
    nombres: sanitizeString(caso.nombres),
    apellidos: sanitizeString(caso.apellidos),
    tipoFraude: sanitizeString(caso.tipoFraude),
    licenciado: sanitizeString(caso.licenciado),
    conceptoPago: sanitizeString(caso.conceptoPago),
  };
}

export async function buscarCasoPorFolioCompletoAdmin(
  folio: string
): Promise<{ id: string; caso: Caso } | null> {
  const folioNormalizado = folio.trim().toUpperCase();
  for (const [id, caso] of store) {
    if (caso.folio === folioNormalizado) {
      return { id, caso: { ...caso } };
    }
  }
  return null;
}

export async function guardarCasoAdmin(caso: Caso): Promise<void> {
  const validacion = validateCasoData(caso);
  if (!validacion.valid) {
    throw new Error(`Datos inválidos: ${validacion.errors.join(', ')}`);
  }
  const id = crypto.randomUUID();
  store.set(id, sanitizeCaso(caso));
}

export async function actualizarCasoPorFolioAdmin(
  folio: string,
  casoActualizado: Caso
): Promise<number> {
  const validacion = validateCasoData(casoActualizado);
  if (!validacion.valid) {
    throw new Error(`Datos inválidos: ${validacion.errors.join(', ')}`);
  }
  const folioNormalizado = folio.trim().toUpperCase();
  const casoSeguro = sanitizeCaso(casoActualizado);
  let count = 0;
  for (const [id, caso] of store) {
    if (caso.folio === folioNormalizado) {
      store.set(id, casoSeguro);
      count++;
    }
  }
  return count;
}

export async function actualizarClaveAccesoPorFolioAdmin(
  folio: string,
  claveAcceso: ClaveAcceso
): Promise<boolean> {
  const folioNormalizado = folio.trim().toUpperCase();
  let ok = false;
  for (const [id, caso] of store) {
    if (caso.folio === folioNormalizado) {
      store.set(id, { ...caso, claveAcceso });
      ok = true;
    }
  }
  return ok;
}

export async function obtenerUltimoConsecutivoAdmin(): Promise<number> {
  let maxConsecutivo = 0;
  for (const caso of store.values()) {
    if (caso.claveAcceso && caso.claveAcceso.consecutivo > maxConsecutivo) {
      maxConsecutivo = caso.claveAcceso.consecutivo;
    }
  }
  return maxConsecutivo;
}

/** Solo para pruebas locales en el clon */
export function resetMockCasosStore(): void {
  store.clear();
}