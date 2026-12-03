# Clonar la página de administradores (sin datos de clientes)

## Script principal

Desde la carpeta del proyecto:

```powershell
cd "C:\Users\Gothics\Portal Gob MX\gob-mx-fraude-system-git"
.\scripts\clone-admin-sin-datos.ps1
```

Por defecto crea:

`C:\Users\Gothics\Portal Gob MX\portal-admin-clone-sin-datos`

Otra carpeta:

```powershell
.\scripts\clone-admin-sin-datos.ps1 -Destino "D:\ruta\mi-clon-admin"
```

## Qué hace el script

- Copia el proyecto Next.js **sin** `node_modules`, `.next`, `.git`, `.env` ni JSON de Firebase Admin.
- En `uploads/` solo deja `admin.html` y `admin.js` (versión estática con `localStorage`).
- Escribe `.env.local` con `ADMIN_STORAGE=mock` (base en memoria, **sin** datos de producción).
- Genera `CLON_ADMIN_SIN_DATOS.md` en la copia con pasos de uso.

## Probar el clon

```powershell
cd "C:\Users\Gothics\Portal Gob MX\portal-admin-clone-sin-datos"
npm install
npm run dev
```

Navegador: `http://localhost:3000/admin`  
Usuario: `Admin` · Contraseña: la que está en `.env.local` del clon.

## Caso ficticio opcional

Con el servidor en marcha:

```powershell
node scripts/seed-demo-caso.mjs
```

Folio de prueba: `DEMO-001` (sin datos reales).

## Mismo proyecto sin clonar carpeta

En `.env.local` del proyecto original puedes usar solo:

```env
ADMIN_STORAGE=mock
ADMIN_PASSWORD=tu-clave-local
```

El admin funcionará igual pero **no leerá Firestore** hasta quitar `ADMIN_STORAGE=mock`.

## Archivos clave del módulo admin

| Archivo | Rol |
|---------|-----|
| `src/app/admin/page.tsx` | Interfaz del asesor |
| `src/app/lib/admin-data-api.ts` | Llamadas al API |
| `src/app/api/admin/casos/route.ts` | Acciones (buscar, guardar, clave, etc.) |
| `src/server/caso-admin-backend.ts` | Elige mock o Firestore |
| `src/server/caso-admin-mock.ts` | Almacén en memoria (clon) |
| `src/middleware.ts` | HTTP Basic + cookie de sesión |