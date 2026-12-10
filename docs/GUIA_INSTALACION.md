# Guía de instalación y configuración

## 1. Objetivo

Proporcionar las instrucciones necesarias para instalar, configurar y ejecutar el Asistente Financiero en un entorno de desarrollo local, facilitando su mantenimiento y reduciendo errores de configuración.

## 2. Requisitos previos

Antes de instalar el proyecto, se requiere:

- Node.js 24.
- NPM.
- Git.
- Visual Studio Code.
- Navegador web actualizado.
- Conexión a Internet para descargar las dependencias.

Para verificar las herramientas instaladas:

```bash
node --version
npm --version
git --version
```

## 3. Clonar el repositorio

Abrir una terminal y ejecutar:

```bash
git clone https://github.com/jolauschevez1-crypto/asistente-financiero-tarea14.git
cd asistente-financiero-tarea14
```

Abrir la carpeta del proyecto en Visual Studio Code:

```bash
code .
```

## 4. Instalar las dependencias

Desde la carpeta principal del proyecto, ejecutar:

### Backend

```bash
npm ci --prefix BACKEND
```

### Frontend

```bash
npm ci --prefix FRONTEND
```

Estos comandos instalan las dependencias necesarias respetando las versiones registradas en los archivos package-lock.json.

## 5. Configurar las variables de entorno

Crear una copia del archivo de configuración de ejemplo mediante PowerShell, siempre que todavía no exista el archivo .env:

```powershell
Copy-Item BACKEND/.env.example BACKEND/.env
```

Abrir el archivo BACKEND/.env y configurar los valores correspondientes al entorno local.

| Variable | Descripción |
|---|---|
| DATABASE_URL | Conexión a PostgreSQL cuando corresponda |
| JWT_SECRET | Firma de tokens de autenticación |
| REFRESH_JWT_SECRET | Firma de tokens de renovación |
| CRON_SECRET | Protección de tareas programadas |
| GROQ_API_KEY | Integración del asistente de inteligencia artificial |

La configuración de Groq es necesaria para utilizar las funcionalidades de inteligencia artificial.

No utilizar credenciales de producción en el entorno local.

## 6. Inicializar la base de datos

Ejecutar:

```bash
npm run db:init --prefix BACKEND
```

El proyecto permite utilizar PostgreSQL embebido mediante PGlite para el desarrollo local, evitando la necesidad de instalar un servidor externo de base de datos.

Para entornos de producción se requiere una instancia persistente de PostgreSQL.

## 7. Ejecutar la aplicación

Compilar el frontend:

```bash
npm run build --prefix FRONTEND
```

Iniciar el servidor backend:

```bash
npm start --prefix BACKEND
```

Una vez iniciado el servidor, abrir en el navegador la dirección local indicada en la terminal.

### Ejecución alternativa en Windows

El proyecto incluye los siguientes scripts:

- INICIAR_LOCAL.cmd
- INICIAR_LOCAL.ps1

Estos archivos facilitan la ejecución local del sistema.

Para obtener información adicional, consultar el archivo LEEME_LOCAL.md ubicado en la carpeta principal.

## 8. Verificar el funcionamiento

### Pruebas del backend

```bash
npm test --prefix BACKEND
```

### Pruebas del frontend

```bash
npm test --prefix FRONTEND -- --watch=false --browsers=ChromeHeadless
```

Para ejecutar las pruebas del frontend se requiere un navegador Chrome compatible.

### Verificación de compilación

```bash
npm run build --prefix FRONTEND
```

Después de iniciar la aplicación, comprobar las siguientes funcionalidades:

- Registro de usuarios.
- Inicio y cierre de sesión.
- Creación y administración de carteras.
- Registro de ingresos y gastos.
- Visualización de movimientos financieros.
- Administración de presupuestos.
- Gestión de metas de ahorro.
- Consulta de estadísticas.
- Asistente de inteligencia artificial, si está configurado.

## 9. Solución de problemas

| Problema | Posible solución |
|---|---|
| Node.js no reconocido | Verificar su instalación y configuración en el PATH |
| Dependencias faltantes | Ejecutar nuevamente npm ci |
| Error de autenticación | Revisar las variables de entorno relacionadas con JWT |
| Error de conexión a la base de datos | Revisar la configuración e inicialización de la base de datos |
| Error de compilación | Verificar las dependencias y los mensajes de Angular |
| Puerto ocupado | Cerrar el proceso que utiliza el puerto o modificar la configuración local |
| Asistente IA no disponible | Comprobar la configuración de GROQ_API_KEY |
| Error al ejecutar pruebas del frontend | Verificar la instalación de Chrome |

## 10. Políticas de seguridad

Para garantizar una configuración segura del proyecto:

- No publicar archivos .env en GitHub.
- No almacenar contraseñas directamente en el código fuente.
- No compartir claves API ni tokens de autenticación.
- Utilizar credenciales diferentes para desarrollo y producción.
- Utilizar datos ficticios durante las pruebas.
- Respetar las exclusiones definidas en el archivo .gitignore.
- No publicar bases de datos locales ni respaldos confidenciales.
- Mantener las dependencias actualizadas y revisar sus vulnerabilidades.
- No modificar el entorno original de producción durante las pruebas locales.