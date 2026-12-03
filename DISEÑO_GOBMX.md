# Diseño alineado con gob.mx

## Comportamiento

1. **Sincronización visual** — Cada hora el servidor lee [gob.mx](https://www.gob.mx/) y expone `/api/gobmx/design-manifest` con las hojas de estilo y logos vigentes. El navegador las carga automáticamente junto con el marco oficial `framework-gb.cdn.gob.mx`.

2. **Buscador propio** — La sección hero y la consulta CURP + clave **no cambian**; es el sistema único del portal.

3. **Enlaces oficiales** — Menús, categorías y pie de página abren los destinos reales de gob.mx en **la misma pestaña**. Al usar **Atrás** (barra o móvil), el usuario regresa a `portal-gob-mx-tramites.vercel.app`.

4. **Sin `target="_blank"`** en enlaces decorativos del portal público (salvo que gob.mx lo exija en el futuro en un caso puntual).

## Archivos clave

- `src/lib/gobmx-design-sync.ts` — Lector del HTML de gob.mx
- `src/components/gobmx/GobMxOutboundLink.tsx` — Navegación con regreso al portal
- `src/components/gobmx/GobMxPortalShell.tsx` — Cabecera y navegación

## Verificación manual

1. Abrir el portal → revisar logo y tipografía.
2. Clic en **Trámites** → llegar a gob.mx → **Atrás** → volver al portal.
3. Consulta CURP + clave → debe seguir funcionando igual.