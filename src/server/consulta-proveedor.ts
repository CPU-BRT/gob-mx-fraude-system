/**
 * Punto de extensión para tu nueva página "consulta de caso".
 * Sustituye esta implementación cuando definas folios, claves y origen de datos.
 *
 * Firma requerida:
 *   buscarCasoConClave(folio, clave) → { caso, error }
 *
 * El objeto `caso` debe ser compatible con ConsultaApiCaso (ver consulta-buscador-types.ts).
 */
export { buscarCasoConClaveMock as buscarCasoConClave } from '@/server/consulta-caso-mock';