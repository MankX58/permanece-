# Permanece+

Permanece+ es una plataforma de acompañamiento académico que conecta estudiantes con mentores y docentes. Permite publicar y solicitar asesorías, coordinar horarios, hacer seguimiento a las sesiones y consultar reportes de impacto.

## Funcionalidades

- **Estudiantes:** consultar el banco de asesorías, inscribirse, solicitar sesiones y valorar la ayuda recibida.
- **Mentores y docentes:** publicar asesorías, gestionar solicitudes y horarios, y registrar asistencia y retroalimentación.
- **Coordinación y administración:** gestionar materias y especialidades, administrar usuarios y consultar reportes.
- **Para toda la comunidad:** calendario, notificaciones, centro de ayuda y política de privacidad.

Las funciones disponibles dependen del rol de cada usuario. Los estudiantes y mentores también pueden elegir su carrera y registrar su promedio por periodo.

## Tecnologías

- React 19 y Vite
- Express 5 para la API
- Auth0 para inicio de sesión y autenticación de solicitudes
- PostgreSQL en Neon para persistencia
- Vercel para despliegue (frontend y API)

## Requisitos

- Node.js y npm, en versiones compatibles con Vite 8
- Una base de datos PostgreSQL accesible desde Neon
- Una aplicación de tipo **Single Page Application** configurada en Auth0

## Configuración local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el archivo local de variables de entorno:

   ```bash
   cp .env.example .env
   ```

3. Completa `.env` con el dominio y el Client ID de Auth0 y la URL de conexión de Neon:

   ```dotenv
   VITE_AUTH0_DOMAIN=tu-tenant.us.auth0.com
   VITE_AUTH0_CLIENT_ID=tu-client-id
   DATABASE_URL=postgresql://usuario:clave@host.neon.tech/basededatos?sslmode=require
   ```

   En la configuración de Auth0, permite como callback y origen la URL local de Vite (normalmente `http://localhost:5173`). La API valida los tokens usando el Client ID como audiencia.

4. Crea o actualiza las tablas de la base de datos:

   ```bash
   npm run db:setup
   ```

5. Inicia la aplicación y la API en **dos terminales**:

   ```bash
   npm run dev
   ```

   ```bash
   npm run server
   ```

   Abre la URL que muestra Vite, normalmente `http://localhost:5173`. Durante el desarrollo, Vite reenvía las solicitudes `/api` al servidor local en `http://localhost:3001`.

### Datos de ejemplo

Para cargar asesorías y solicitudes de demostración en una base sin asesorías, ejecuta:

```bash
npm run db:setup -- --con-ejemplos
```

La inicialización normal solo crea y actualiza tablas; no carga datos de ejemplo automáticamente.

## Roles y primer acceso

Los roles disponibles son `estudiante`, `mentor`, `docente`, `coordinador` y `admin`. La primera cuenta que acceda a una base de datos sin usuarios se registra como administradora; las siguientes se registran como estudiantes. Por eso, verifica que la primera cuenta que inicie sesión sea la cuenta de administración prevista antes de habilitar el acceso a otras personas.

## Despliegue en Vercel

Configura en el proyecto de Vercel las mismas variables de entorno (`VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID` y `DATABASE_URL`) y añade el dominio publicado a las URL permitidas de la aplicación en Auth0. La función de `api/index.js` reutiliza el servidor Express y `vercel.json` dirige las solicitudes `/api` a esa función.

Para generar una compilación local del frontend:

```bash
npm run build
```

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run server` | Inicia la API Express en modo de observación. |
| `npm run db:setup` | Crea y actualiza las tablas de la base de datos. |
| `npm run build` | Genera la compilación de producción del frontend. |
| `npm run preview` | Sirve localmente la compilación de Vite. |
