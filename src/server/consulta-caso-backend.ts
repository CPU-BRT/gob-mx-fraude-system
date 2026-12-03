const useMock = process.env.CONSULTA_STORAGE === 'mock';

export async function buscarCasoConClave(
  folio: string,
  claveIngresada: string
): Promise<{ caso: import('@/app/lib/caso-model').Caso | null; error: string | null }> {
  if (useMock) {
    const { buscarCasoConClaveMock } = await import('@/server/consulta-caso-mock');
    return buscarCasoConClaveMock(folio, claveIngresada);
  }
  const { buscarCasoConClaveAdmin } = await import('@/server/caso-firestore-admin');
  return buscarCasoConClaveAdmin(folio, claveIngresada);
}