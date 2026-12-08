# Asistente Financiero

Aplicación web de finanzas personales para registrar ingresos y gastos, controlar presupuestos y metas, y consultar el estado de tus cuentas con un asistente de inteligencia artificial.

Proyecto seleccionado para la Tarea 14 de Ingeniería de Software I de la Universidad Técnica de Machala, orientada a la gestión colaborativa de versiones y cambios mediante Git y GitHub.

**Demo original:** [asistente-financiero-seven.vercel.app](https://asistente-financiero-seven.vercel.app)

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
[![Verificar aplicación](https://github.com/jolauschevez1-crypto/asistente-financiero-tarea14/actions/workflows/quality.yml/badge.svg)](https://github.com/jolauschevez1-crypto/asistente-financiero-tarea14/actions/workflows/quality.yml)

## Funcionalidades

- **Carteras multidivisa:** cada cartera tiene su moneda (USD, EUR, MXN) y el panel muestra el total convertido con tasas de referencia diarias.
- **Movimientos y carga rápida:** registro de ingresos y gastos, con carga de hasta 30 gastos a la vez y vista previa antes de guardar.
- **Presupuestos, metas y deudas:** seguimiento de límites de gasto, objetivos de ahorro y pagos pendientes.
- **Recordatorios:** avisos de pagos que se confirman antes de mover dinero.
- **Gastos compartidos:** grupos para dividir gastos entre varias personas.
- **Estadísticas:** resúmenes del comportamiento financiero.
- **Asistente con IA:** responde preguntas sobre las finanzas del usuario sin realizar movimientos.
- **Seguridad:** autenticación con JWT, contraseñas robustas, sesiones con expiración y panel de administración.

## Tecnologías

| Capa | Herramientas |
|---|---|
| Frontend | Angular 20, TypeScript |
| Backend | Node.js, Express |
| Base de datos | PostgreSQL y PGlite |
| Inteligencia artificial | Groq |
| Despliegue | Vercel |
| Calidad | Pruebas automatizadas y GitHub Actions |
| Control de versiones | Git y GitHub |

## Estructura del proyecto

```text
asistente-financiero-tarea14/
├── .github/          Flujos de automatización
├── FRONTEND/         Aplicación Angular
├── BACKEND/          API REST, servicios y pruebas
├── api/              Funciones de Vercel
├── docs/             Documentación del proyecto
├── .gitignore        Exclusión de archivos locales
├── package.json      Configuración del proyecto
├── INICIAR_LOCAL.cmd Script de ejecución local
├── INICIAR_LOCAL.ps1 Script de PowerShell
├── LEEME_LOCAL.md    Instrucciones de ejecución
├── README.md         Documentación principal
└── vercel.json       Configuración de despliegue
```

## Desarrollo local

1. Instalar Node.js 24.
2. Clonar el repositorio:

```bash
git clone https://github.com/jolauschevez1-crypto/asistente-financiero-tarea14.git
cd asistente-financiero-tarea14
```

3. Instalar las dependencias:

```bash
npm ci --prefix BACKEND
npm ci --prefix FRONTEND
```

4. Copiar `BACKEND/.env.example` a `BACKEND/.env` y configurar secretos locales nuevos.
5. Inicializar la base de datos:

```bash
npm run db:init --prefix BACKEND
```

6. Compilar el frontend e iniciar el backend:

```bash
npm run build --prefix FRONTEND
npm start --prefix BACKEND
```

También se puede utilizar `INICIAR_LOCAL.cmd`. Consultar `LEEME_LOCAL.md` para obtener más detalles.

La base de datos local utiliza PostgreSQL embebido mediante PGlite. Un entorno de producción requiere PostgreSQL persistente.

## Pruebas

Para comprobar el funcionamiento del proyecto se pueden ejecutar los siguientes comandos:

```bash
npm test --prefix BACKEND
npm test --prefix FRONTEND -- --watch=false --browsers=ChromeHeadless
npm run build --prefix FRONTEND
```

El proyecto también dispone de flujos de automatización mediante GitHub Actions.

## Publicación en Vercel

El proyecto original se encuentra desplegado en Vercel y dispone del archivo `vercel.json` para configurar su publicación.

Este repositorio es independiente y está destinado a la Tarea 14 de Ingeniería de Software I. No debe conectarse al despliegue original de producción.

En caso de realizar un despliegue independiente, las variables privadas deberán configurarse directamente en Vercel:

- `DATABASE_URL`
- `JWT_SECRET`
- `REFRESH_JWT_SECRET`
- `CRON_SECRET`
- `GROQ_API_KEY`

No se deben publicar archivos `.env`, contraseñas, bases de datos locales ni claves API.

## Reglas del producto

- Cada cartera mantiene su propia moneda. Cambiar la moneda de presentación no modifica los importes almacenados.
- Las tasas de referencia del BCE se consultan mediante Frankfurter y se actualizan diariamente.
- Si el proveedor de tasas falla, se utiliza la última tasa válida disponible.
- Los importes históricos se valoran con la tasa correspondiente a su fecha.
- La conversión de moneda de una cartera requiere vista previa y confirmación.
- Las contraseñas deben tener al menos 10 caracteres, incluyendo mayúsculas, minúsculas, números y caracteres especiales.
- Los recordatorios requieren confirmación antes de realizar movimientos.
- La carga rápida admite hasta 30 gastos y guarda las operaciones en una sola transacción.
- Los reintentos con la misma clave no deben duplicar movimientos.
- El asistente de inteligencia artificial únicamente realiza consultas.
- Las sesiones tienen una duración máxima de 30 minutos desde el inicio.
- La autenticación mediante Google requiere configurar el Client ID y los orígenes autorizados.

Los registros de auditoría se encuentran en `docs/auditoria`. Los datos utilizados en las pruebas son ficticios.

## Gestión colaborativa del proyecto

El Asistente Financiero utiliza Git y GitHub para controlar las versiones, registrar las modificaciones y facilitar el trabajo colaborativo entre los integrantes.

### Organización de ramas

| Rama | Responsable | Actividad |
|---|---|---|
| `main` | Equipo | Versión estable del proyecto |
| `rama-chevez` | Jolaus Chevez | Documentación y configuración |
| `rama-jara` | Pablo Jara | Mejoras del frontend |
| `rama-gonzalez` | Steven González | Pruebas y validaciones |
| `rama-hurtado` | Manuel Hurtado | Gestión de cambios y versiones |

### Política de integración

- Cada integrante deberá trabajar en su propia rama.
- Cada integrante deberá realizar al menos tres commits significativos.
- Los commits deberán incluir mensajes claros y descriptivos.
- Los cambios deberán verificarse antes de solicitar su integración.
- Cada integrante deberá crear al menos un pull request.
- Los pull requests deberán ser revisados por otro integrante antes de integrarse a la rama principal.
- Las solicitudes de cambio deberán registrarse mediante GitHub Issues.
- No se deberán publicar credenciales ni información confidencial.

### Control de versiones

Para esta práctica se utilizarán las siguientes etiquetas:

| Versión | Descripción | Estado |
|---|---|---|
| `v1.0.0` | Versión inicial del proyecto para la Tarea 14 | Registrada |
| `v1.1.0` | Versión con las mejoras colaborativas del equipo | Planificada |

La versión final deberá incorporar los cambios aprobados y documentados durante el desarrollo de la actividad.

## Integrantes

- Anthony Jolaus Chevez Romero
- Pablo Jara
- Steven González
- Manuel Hurtado

## Información académica

- **Universidad:** Universidad Técnica de Machala.
- **Carrera:** Tecnologías de la Información.
- **Asignatura:** Ingeniería de Software I.
- **Docente:** Ing. Jimmy Rolando Molina Ríos.
- **Actividad:** Tarea 14 - Gestión colaborativa de versiones y cambios mediante Git y GitHub.

## Autor original

**Anthony Jolaus Chevez Romero**

Estudiante de Tecnologías de la Información de la Universidad Técnica de Machala.

GitHub: [@jolauschevez1-crypto](https://github.com/jolauschevez1-crypto)