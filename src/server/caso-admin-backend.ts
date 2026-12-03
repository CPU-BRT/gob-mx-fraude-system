/**
 * Punto único de importación del API admin.
 * ADMIN_STORAGE=mock → memoria vacía (clon sin clientes).
 * Cualquier otro valor → Firestore (producción / staging).
 */
import type { Caso, ClaveAcceso } from '@/app/lib/caso-model';

const useMock = process.env.ADMIN_STORAGE === 'mock';

async function firestore() {
  return import('@/server/caso-firestore-admin');
}

async function mock() {
  return import('@/server/caso-admin-mock');
}

async function backend() {
  return useMock ? mock() : firestore();
}

export async function buscarCasoPorFolioCompletoAdmin(folio: string) {
  const b = await backend();
  return b.buscarCasoPorFolioCompletoAdmin(folio);
}

export async function guardarCasoAdmin(caso: Caso) {
  const b = await backend();
  return b.guardarCasoAdmin(caso);
}

export async function actualizarCasoPorFolioAdmin(folio: string, casoActualizado: Caso) {
  const b = await backend();
  return b.actualizarCasoPorFolioAdmin(folio, casoActualizado);
}

export async function actualizarClaveAccesoPorFolioAdmin(folio: string, claveAcceso: ClaveAcceso) {
  const b = await backend();
  return b.actualizarClaveAccesoPorFolioAdmin(folio, claveAcceso);
}

export async function obtenerUltimoConsecutivoAdmin() {
  const b = await backend();
  return b.obtenerUltimoConsecutivoAdmin();
}