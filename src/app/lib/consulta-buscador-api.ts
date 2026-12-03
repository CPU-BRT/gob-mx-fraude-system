import type { ConsultaApiResponse } from './consulta-buscador-types';

export async function consultarCasoEnServidor(
  folio: string,
  clave: string,
  endpoint = '/api/caso/consulta'
): Promise<ConsultaApiResponse> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ folio, clave }),
  });
  return (await response.json()) as ConsultaApiResponse;
}