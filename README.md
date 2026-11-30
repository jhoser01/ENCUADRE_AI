<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="public/brand/logo-light.png" />
  <img alt="ENCUADRE — Alinea la visión. Antes de tomar la foto." src="public/brand/logo-dark.png" width="380" />
</picture>

<br />

### **Alinea la visión. Antes de tomar la foto.**

Plataforma web full-stack con IA multimodal que transforma expectativas fotográficas subjetivas en **comparaciones visuales reales**, calcula un **Alignment Score determinístico (0–100)** y genera un **Visual Brief con aprobación dual** entre fotógrafo y cliente.

<br />

[![Live Demo](https://img.shields.io/badge/Live%20Demo-encuadre--ai.vercel.app-7C3DFF?style=for-the-badge&logo=vercel&logoColor=white)](https://encuadre-ai.vercel.app)
[![CI Quality Gates](https://github.com/jhoser01/ENCUADRE_AI/actions/workflows/ci.yml/badge.svg)](https://github.com/jhoser01/ENCUADRE_AI/actions/workflows/ci.yml)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini%202.0-Multimodal%20AI-8E75B2?style=flat-square&logo=google&logoColor=white)

<br />

[Demo en vivo](https://encuadre-ai.vercel.app) · [Galería](#galería-del-producto) · [Cómo funciona](#cómo-funciona) · [Motor de Alineación](#motor-de-alineación-determinístico) · [Arquitectura](#arquitectura-y-stack) · [Instalación](#instalación-local) · [Autor](#autor)

</div>

---

<div align="center">
  <img src="docs/images/landing-full.png" alt="ENCUADRE — Landing page en producción" width="100%" />
  <br />
  <sub><em>Captura real de la aplicación desplegada en <a href="https://encuadre-ai.vercel.app">encuadre-ai.vercel.app</a>.</em></sub>
</div>

---

## El Problema y la Solución

En fotografía profesional (bodas, retratos, editorial, marca personal), la mayoría de los malentendidos ocurren **antes de disparar la cámara**: los clientes describen lo que buscan con palabras ambiguas (*"natural"*, *"cinematográfico"*, *"elegante"*, *"con buena luz"*) que significan cosas distintas para cada persona.

**ENCUADRE** reemplaza esa ambigüedad verbal por un flujo visual estructurado:

1. **Style DNA del Fotógrafo** — El fotógrafo sube fotografías representativas de su portafolio; el pipeline de IA multimodal extrae un vector de **14 dimensiones visuales** (calidez, luminosidad, luz natural, espontaneidad, nivel de retoque, composición, etc.).
2. **Test Visual del Cliente (cero fricción)** — El cliente recibe un enlace seguro o código QR por WhatsApp. Sin crear cuenta ni instalar apps, responde comparaciones visuales A/B sobre fotografías reales del estudio.
3. **Alignment Score Determinístico (0–100)** — Un motor matemático puro (no un LLM) calcula la compatibilidad entre el estilo del fotógrafo y las preferencias del cliente, señalando coincidencias clave y divergencias concretas.
4. **Visual Brief con Aprobación Dual** — Se sintetiza un acuerdo visual compartido (dirección estética, *must-have shots*, elementos a evitar y nivel de edición) que ambas partes aprueban antes de la sesión.

---

## Galería del Producto

### Experiencia en Producción (`encuadre-ai.vercel.app`)

<table>
  <tr>
    <td align="center" width="38%">
      <img src="docs/images/studio-login.png" alt="ENCUADRE Studio — Login" width="100%" />
      <br />
      <sub><strong>Studio Login</strong> — Acceso autenticado con Supabase Auth</sub>
    </td>
    <td align="center" width="38%">
      <img src="docs/images/studio-signup.png" alt="ENCUADRE Studio — Registro" width="100%" />
      <br />
      <sub><strong>Registro de Estudio</strong> — Onboarding rápido para fotógrafos</sub>
    </td>
    <td align="center" width="24%">
      <img src="docs/images/landing-mobile.png" alt="ENCUADRE — Vista móvil" width="100%" />
      <br />
      <sub><strong>Mobile First</strong> — Diseño responsivo</sub>
    </td>
  </tr>
</table>

### ENCUADRE Studio (Desktop — Panel del Fotógrafo)

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/studio-dashboard.png" alt="ENCUADRE Studio — Dashboard de proyectos" width="100%" />
      <br />
      <sub><strong>Dashboard Studio</strong> — Proyectos activos, sesiones en espera, briefs por aprobar y puntajes de alineación</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/alignment-analysis.png" alt="ENCUADRE Studio — Análisis de Alineación" width="100%" />
      <br />
      <sub><strong>Análisis de Alineación</strong> — Alignment Score, coincidencias clave, alertas de divergencia y comparativa Studio vs Cliente</sub>
    </td>
  </tr>
</table>

### ENCUADRE Client (Mobile — Experiencia sin Registro)

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/client-pairwise.png" alt="ENCUADRE Client — Comparación visual A/B" width="300" />
      <br />
      <sub><strong>Test Visual Pairwise (A/B)</strong> — El cliente elige intuitivamente entre pares de fotografías reales</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/images/client-visual-brief.png" alt="ENCUADRE Client — Visual Brief y aprobación dual" width="300" />
      <br />
      <sub><strong>Visual Brief Acordado</strong> — Dirección visual, tomas indispensables, referencias y aprobación dual</sub>
    </td>
  </tr>
</table>

---

## Cómo Funciona

```mermaid
sequenceDiagram
    actor F as Fotógrafo (Studio)
    participant S as ENCUADRE (Next.js + Supabase + IA)
    actor C as Cliente (Mobile sin cuenta)

    F->>S: Sube portafolio (optimizado WebP + sin EXIF)
    S->>S: IA multimodal extrae 14 dimensiones → Style DNA
    F->>S: Crea proyecto y genera enlace seguro + QR
    S-->>C: Enlace con token criptográfico (128-bit SHA-256)
    C->>S: Completa comparaciones visuales A/B + contexto
    S->>S: Calcula Preference Vector + Alignment Score determinístico
    S->>S: Detecta divergencias y genera Visual Brief
    S-->>F: Muestra Alignment Score y alertas
    F->>S: Aprueba Visual Brief
    C->>S: Aprueba Visual Brief
    S-->>F: Brief Acordado ✓
```

---

## Motor de Alineación Determinístico

Una decisión central de arquitectura en ENCUADRE es que **el Alignment Score jamás lo inventa un LLM**. La IA multimodal se limita a:
1. Extraer 14 dimensiones visuales normalizadas `[0, 1]` de las fotografías del portafolio (con salida validada estrictamente por Zod).
2. Redactar el resumen estructurado del *Visual Brief*.

El cálculo del puntaje es una función matemática pura y testeable (`src/server/services/alignment.ts`):

$$\text{score} = 100 \times \Big[0.60 \times (1 - \text{weightedL1}) + 0.40 \times \text{normalizedCosine}\Big]$$

- **`weightedL1`**: distancia L1 ponderada entre el *Style DNA* del fotógrafo y el vector de preferencias del cliente (con mayor peso en dimensiones críticas como nivel de retoque, luminosidad y espontaneidad).
- **`normalizedCosine`**: similitud coseno normalizada a `[0, 1]` para capturar coherencia direccional de estilo.

| Rango | Nivel | Interpretación |
| :---: | :--- | :--- |
| **85 – 100** | `Alineación muy alta` | Alta sintonía estética entre estudio y cliente |
| **70 – 84** | `Buena alineación` | Base sólida con ajustes menores por conversar |
| **55 – 69** | `Alineación media` | Revisar puntos de divergencia detectados antes de la sesión |
| **< 55** | `Divergencias importantes` | Conviene alinear expectativas o ajustar el enfoque |

> **Nota de transparencia:** Estas bandas son una heurística de producto definida para el MVP y documentada en [`docs/ALIGNMENT_ENGINE.md`](docs/ALIGNMENT_ENGINE.md); no representan una métrica psicométrica validada científicamente.

---

## Arquitectura y Stack

| Capa | Tecnología | Rol en el proyecto |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript strict | UI dual: Studio (Desktop Dark) + Client (Mobile Light) |
| **Estilos** | Tailwind CSS v4, Radix UI, Lucide Icons | Design System *Encuadre Studio* (`#080714`, `#7C3DFF`, `#16C95A`) |
| **Backend & DB** | Supabase (PostgreSQL, Auth, Storage, RLS) | Persistencia segura, Server Actions y capa de repositorios |
| **IA Multimodal** | Gemini 2.0 Flash (default) / OpenAI GPT-4o (adaptador) | Extracción de features visuales y síntesis de Visual Brief |
| **Procesamiento** | Sharp, Zod v4, QRCode | Optimización WebP, eliminación EXIF/GPS, validación estricta |
| **Testing & CI** | Vitest (28 unit tests), Playwright (E2E), GitHub Actions | Quality Gates automáticos (`lint`, `typecheck`, `test`, `build`) |
| **Despliegue** | Vercel | Hosting serverless con previews automáticos por PR |

<details>
<summary><strong>Ver estructura del proyecto</strong></summary>

```text
encuadre/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Login y registro de estudios
│   │   ├── app/                # ENCUADRE Studio (protegido por sesión)
│   │   │   ├── portfolio/      # Subida y gestión de portafolio
│   │   │   ├── style-dna/      # Perfil visual de 14 dimensiones
│   │   │   ├── clients/        # Directorio de clientes
│   │   │   └── projects/       # Proyectos, Alineación y Visual Brief
│   │   └── s/[token]/          # ENCUADRE Client (acceso por token sin cuenta)
│   ├── components/             # UI base, branding, layouts y gráficos (Gauge)
│   ├── features/               # Módulos de dominio (alignment, client-session, projects)
│   ├── server/
│   │   ├── actions/            # Server Actions validadas con Zod
│   │   ├── repositories/       # Capa de acceso a datos Supabase
│   │   └── services/           # Lógica pura: Alignment Engine, Style DNA, Preference Vector
│   └── lib/                    # Proveedores IA, seguridad de tokens, Sharp, Supabase SSR
├── supabase/
│   ├── migrations/             # Migraciones SQL versionadas + políticas RLS
│   └── seed/                   # Datos de demostración idempotentes
├── tests/
│   ├── unit/                   # Tests unitarios (Vitest): alignment, style-dna, tokens
│   └── e2e/                    # Golden Path end-to-end (Playwright)
└── docs/                       # Arquitectura, seguridad, IA, motor de alineación e imágenes
```

</details>

---

## Seguridad y Privacidad

- **Row Level Security (RLS)** habilitado en todas las tablas de Supabase: cada fotógrafo solo puede leer y modificar sus propios registros.
- **Tokens criptográficos para clientes**: 128 bits de entropía, almacenados únicamente como hash **SHA-256** en base de datos y con expiración automática de 14 días.
- **Privacidad de imágenes**: nunca se almacenan archivos RAW ni metadatos sensibles; `sharp` convierte a WebP optimizado (máx. 1920px) y elimina metadatos EXIF/GPS.
- **Aislamiento de credenciales**: `SUPABASE_SERVICE_ROLE_KEY` solo existe en el servidor; ninguna credencial de demostración se expone en el repositorio.

---

## Instalación Local

### Prerrequisitos
- Node.js 22+ y npm 10+
- Proyecto en [Supabase](https://supabase.com) (PostgreSQL, Auth y Storage)
- API Key de [Google AI Studio (Gemini)](https://aistudio.google.com) o OpenAI

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/jhoser01/ENCUADRE_AI.git
cd ENCUADRE_AI

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Completa .env.local con tus credenciales de Supabase y Gemini/OpenAI

# 4. Aplicar migraciones y datos demo (opcional, requiere Supabase CLI)
npm run db:migrate
npm run db:seed

# 5. Ejecutar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Comandos Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo local |
| `npm run build` | Compila la aplicación para producción |
| `npm run lint` | Ejecuta ESLint (Next.js 16 flat config) |
| `npm run typecheck` | Verifica tipado estricto con TypeScript (`tsc --noEmit`) |
| `npm run test` | Ejecuta la suite de pruebas unitarias (Vitest) |
| `npm run test:e2e` | Ejecuta pruebas end-to-end (Playwright) |

---

## Documentación Técnica

| Documento | Contenido |
| :--- | :--- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Arquitectura del sistema y convenciones |
| [ALIGNMENT_ENGINE.md](docs/ALIGNMENT_ENGINE.md) | Fórmula matemática y pesos de las 14 dimensiones |
| [AI_PIPELINE.md](docs/AI_PIPELINE.md) | Pipeline de extracción multimodal y generación de briefs |
| [DATABASE.md](docs/DATABASE.md) | Esquema relacional, migraciones y políticas RLS |
| [SECURITY.md](docs/SECURITY.md) | Modelo de seguridad, tokens y privacidad de imágenes |
| [DESIGN_WORKFLOW.md](docs/DESIGN_WORKFLOW.md) | Sistema visual *Encuadre Studio*, tokens y pantallas |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Guía de despliegue en Vercel y Supabase |
| [CHANGELOG.md](CHANGELOG.md) | Historial de versiones |

---

## Autor

Desarrollado por **[@jhoser01](https://github.com/jhoser01)**.

<div align="center">
  <br />
  <a href="https://github.com/jhoser01">
    <img src="https://img.shields.io/badge/GitHub-@jhoser01-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub @jhoser01" />
  </a>
  <a href="https://encuadre-ai.vercel.app">
    <img src="https://img.shields.io/badge/Ver%20Proyecto-ENCUADRE%20AI-7C3DFF?style=for-the-badge&logo=vercel&logoColor=white" alt="Ver Proyecto ENCUADRE AI" />
  </a>
</div>
