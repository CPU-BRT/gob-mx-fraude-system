# Clonar solo el buscador (sin datos ni claves reales)

## Comando

```powershell
cd "C:\Users\Gothics\Portal Gob MX\gob-mx-fraude-system-git"
.\scripts\clone-buscador-sin-datos.ps1
```

Carpeta por defecto: `C:\Users\Gothics\Portal Gob MX\portal-buscador-clone-sin-datos`

## Qué obtienes

| Pieza | Descripción |
|-------|-------------|
| `PortalConsultaBuscador.tsx` | Diseño completo tipo datos.gob.mx |
| `consulta-buscador-logic.ts` | Parseo CURP + clave, mapeo a pantalla |
| `consulta-proveedor.ts` | **Aquí conectas** tu regla de folios |
| `consulta-caso-mock.ts` | Mock vacío + vista previa UI |

## Vista previa del diseño (opcional)

En el clon, busca: `VISTA-PREVIA UI00` (folio + clave separados por espacio).

## En el proyecto original

El home (`/`) ya usa el mismo componente. Para desarrollo sin Firestore:

```env
CONSULTA_STORAGE=mock
```

Producción sin esa variable sigue consultando Firestore como antes.

## Siguiente paso para tu nueva “consulta de caso”

1. Copia el clon o reutiliza `PortalConsultaBuscador`.
2. Implementa `consulta-proveedor.ts` con tu origen de datos.
3. Ajusta `placeholderBusqueda` cuando definan el formato de folio.