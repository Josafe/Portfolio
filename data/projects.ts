import type { Project } from '~/types/project'

/**
 * Manually curated portfolio projects: the single source of truth for the projects page.
 *
 * - Every text field must be written in Catalan, Spanish and English.
 * - `status` and `context` must describe the real situation; omit them when not confirmed.
 * - Do not add placeholder projects, invented dates, client relationships or metrics.
 */
export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: {
      ca: 'Personal Portfolio',
      es: 'Personal Portfolio',
      en: 'Personal Portfolio'
    },
    description: {
      ca: 'Portfolio multilingüe modern construït amb Nuxt 3, Vue, TypeScript i Tailwind CSS, amb disseny responsive, optimització SEO i una arquitectura reutilitzable.',
      es: 'Portfolio multilingüe moderno construido con Nuxt 3, Vue, TypeScript y Tailwind CSS, con diseño responsive, optimización SEO y una arquitectura reutilizable.',
      en: 'Modern multilingual portfolio built with Nuxt 3, Vue, TypeScript and Tailwind CSS, featuring responsive design, SEO optimisation and a reusable architecture.'
    },
    status: 'live',
    category: 'web',
    context: 'personal',
    technologies: ['Nuxt 3', 'Vue', 'TypeScript', 'Tailwind CSS', 'Nuxt i18n'],
    features: {
      ca: [
        'Disseny responsive.',
        'Optimització SEO.',
        'Arquitectura reutilitzable.',
        'Multilingüe: català, castellà i anglès.',
        'Validació automàtica de les dades dels projectes amb proves.',
        'Pàgina de detall per projecte amb transicions de vista.'
      ],
      es: [
        'Diseño responsive.',
        'Optimización SEO.',
        'Arquitectura reutilizable.',
        'Multilingüe: catalán, castellano e inglés.',
        'Validación automática de los datos de los proyectos con pruebas.',
        'Página de detalle por proyecto con transiciones de vista.'
      ],
      en: [
        'Responsive design.',
        'SEO optimisation.',
        'Reusable architecture.',
        'Multilingual: Catalan, Spanish and English.',
        'Automated validation of the project data with tests.',
        'A detail page for each project with view transitions.'
      ]
    },
    techStack: [
      { name: 'Nuxt 3', role: { ca: "Framework de l'aplicació: rutes, renderitzat i SEO.", es: 'Framework de la aplicación: rutas, renderizado y SEO.', en: 'Application framework: routing, rendering and SEO.' } },
      { name: 'Vue', role: { ca: 'Components de la interfície.', es: 'Componentes de la interfaz.', en: 'User interface components.' } },
      { name: 'TypeScript', role: { ca: 'Tipus de les dades i del codi.', es: 'Tipos de los datos y del código.', en: 'Types for the data and the code.' } },
      { name: 'Tailwind CSS', role: { ca: 'Estils i disseny responsive.', es: 'Estilos y diseño responsive.', en: 'Styling and responsive design.' } },
      { name: 'Nuxt i18n', role: { ca: 'Traduccions i rutes en català, castellà i anglès.', es: 'Traducciones y rutas en catalán, castellano e inglés.', en: 'Translations and routes in Catalan, Spanish and English.' } },
      { name: 'Vitest', role: { ca: 'Proves de les dades dels projectes.', es: 'Pruebas de los datos de los proyectos.', en: 'Tests of the project data.' } }
    ],
    metrics: [
      { value: '3', label: { ca: 'idiomes', es: 'idiomas', en: 'languages' } }
    ],
    featured: true,
    order: 1,
    links: {
      live: 'https://www.josafe.dev',
      repository: 'https://github.com/Josafe/Portfolio'
    }
  },
  {
    slug: 'agc-padel-academy',
    title: {
      ca: 'AGC Padel Academy',
      es: 'AGC Padel Academy',
      en: 'AGC Padel Academy'
    },
    description: {
      ca: "Plataforma web per a l'acadèmia amb enfocament comercial i experiència premium per alumnes i staff, amb gestió de reserves i pagaments.",
      es: 'Plataforma web para la academia con enfoque comercial y una experiencia premium para alumnos y staff, con gestión de reservas y pagos.',
      en: 'Web platform for the academy with a commercial focus and a premium experience for students and staff, including booking and payment management.'
    },
    status: 'live',
    category: 'web',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Stripe'],
    features: {
      ca: [
        'Reserves de classes amb franges horàries i sincronització de les pistes amb els horaris.',
        'Pagaments amb Stripe, amb confirmació automàtica del pagament i avís de verificació.',
        "Factures en PDF generades automàticament, amb codi QR i desades a l'emmagatzematge.",
        'Neteja automàtica de les reserves pendents no pagades.',
        'Pàgines de classes, viatges, tornejos i contacte, amb formulari de contacte.',
        "Inici de sessió i registre d'usuaris."
      ],
      es: [
        'Reservas de clases con franjas horarias y sincronización de las pistas con los horarios.',
        'Pagos con Stripe, con confirmación automática del pago y aviso de verificación.',
        'Facturas en PDF generadas automáticamente, con código QR y guardadas en el almacenamiento.',
        'Limpieza automática de las reservas pendientes no pagadas.',
        'Páginas de clases, viajes, torneos y contacto, con formulario de contacto.',
        'Inicio de sesión y registro de usuarios.'
      ],
      en: [
        'Lesson bookings with time slots, and courts kept in sync with the schedules.',
        'Stripe payments, with automatic payment confirmation and a verification notice.',
        'Invoices generated automatically as PDFs, with a QR code, and saved to storage.',
        'Automatic cleanup of unpaid pending bookings.',
        'Pages for lessons, trips, tournaments and contact, with a contact form.',
        'User sign-in and registration.'
      ]
    },
    techStack: [
      { name: 'React', role: { ca: 'Interfície de la web.', es: 'Interfaz de la web.', en: "The website's user interface." } },
      { name: 'Vite', role: { ca: 'Entorn de desenvolupament i compilació.', es: 'Entorno de desarrollo y compilación.', en: 'Development server and build tool.' } },
      { name: 'TypeScript', role: { ca: 'Funcions del servidor de Supabase (reserves, factures i pagaments).', es: 'Funciones del servidor de Supabase (reservas, facturas y pagos).', en: 'Supabase server functions (bookings, invoices and payments).' } },
      { name: 'Tailwind CSS', role: { ca: 'Estils i disseny responsive.', es: 'Estilos y diseño responsive.', en: 'Styling and responsive design.' } },
      { name: 'Supabase', role: { ca: "Base de dades, inici de sessió i registre d'usuaris, emmagatzematge de les factures i funcions del servidor.", es: 'Base de datos, inicio de sesión y registro de usuarios, almacenamiento de las facturas y funciones del servidor.', en: 'Database, user sign-in and registration, invoice storage and server functions.' } },
      { name: 'Stripe', role: { ca: 'Pagaments en línia.', es: 'Pagos en línea.', en: 'Online payments.' } }
    ],
    metrics: [
      { value: '1', label: { ca: 'any en funcionament', es: 'año en funcionamiento', en: 'year in operation' } },
      { value: '30-50', label: { ca: 'reserves al mes (classes, viatges i camps), aproximadament', es: 'reservas al mes (clases, viajes y campus), aproximadamente', en: 'bookings per month (lessons, trips and camps), approximately' } },
      { value: '11', label: { ca: 'funcions del servidor', es: 'funciones del servidor', en: 'server functions' } },
      { value: '7', label: { ca: 'pàgines', es: 'páginas', en: 'pages' } }
    ],
    notes: {
      ca: ["MVP finalitzat l'octubre de 2026. Ara s'està estandarditzant com a plataforma per a diferents serveis."],
      es: ['MVP finalizado en octubre de 2026. Ahora se está estandarizando como plataforma para distintos servicios.'],
      en: ['MVP completed in October 2026. It is now being standardised as a platform for different services.']
    },
    featured: true,
    order: 2,
    links: {
      live: 'https://agcpadelacademy.com/'
    }
  },
  {
    slug: 'ai-development-harness',
    title: {
      ca: 'AI Development Harness',
      es: 'AI Development Harness',
      en: 'AI Development Harness'
    },
    description: {
      ca: "Entorn reutilitzable de desenvolupament de software assistit per IA basat en Specification-Driven Development, amb agents especialitzats, verificació automatitzada, fluxos de treball amb Git i aprovació humana. S'integra amb Windows PowerShell i Ollama i admet models d'IA locals i al núvol.",
      es: 'Entorno reutilizable de desarrollo de software asistido por IA basado en Specification-Driven Development, con agentes especializados, verificación automatizada, flujos de trabajo con Git y aprobación humana. Se integra con Windows PowerShell y Ollama y admite modelos de IA locales y en la nube.',
      en: 'Reusable AI-assisted software development environment based on Specification-Driven Development, with specialized agents, automated verification, Git workflows and human approval. It integrates with Windows PowerShell and Ollama and supports local and cloud AI models.'
    },
    notes: {
      ca: ['En fase de pilot sobre projectes reals.'],
      es: ['En fase piloto sobre proyectos reales.'],
      en: ['In a pilot phase on real projects.']
    },
    status: 'in-development',
    category: 'ai-systems',
    technologies: ['PowerShell', 'Claude Code', 'Ollama', 'Qwen3.5', 'Qwen3.6', 'Anthropic API', 'Git'],
    features: {
      ca: [
        "Eina de línia d'ordres en PowerShell 5.1, orquestrada per Claude Code.",
        "Models locals a través d'Ollama: qwen3.5:9b i qwen3.6:35b.",
        "Proveïdors remots opcionals (Anthropic API, APIs compatibles amb OpenAI, Claude CLI), només s'usen amb opt-in explícit, amb límits de despesa i registre de cada petició.",
        'Flux de treball basat en especificacions: especificar, revisar, esmenar, aprovar, desenvolupar, validar la proposta, aplicar i registrar.',
        '41 suites de proves amb més de 2.100 casos de prova.'
      ],
      es: [
        'Herramienta de línea de comandos en PowerShell 5.1, orquestada por Claude Code.',
        'Modelos locales a través de Ollama: qwen3.5:9b y qwen3.6:35b.',
        'Proveedores remotos opcionales (Anthropic API, APIs compatibles con OpenAI, Claude CLI), solo se usan con opt-in explícito, con límites de gasto y registro de cada solicitud.',
        'Flujo de trabajo basado en especificaciones: especificar, revisar, corregir, aprobar, desarrollar, validar la propuesta, aplicar y registrar.',
        '41 suites de pruebas con más de 2.100 casos de prueba.'
      ],
      en: [
        'PowerShell 5.1 command-line tool, orchestrated by Claude Code.',
        'Local models through Ollama: qwen3.5:9b and qwen3.6:35b.',
        'Optional remote providers (Anthropic API, OpenAI-compatible APIs, Claude CLI), used only after explicit opt-in, with spend limits and a record of each request.',
        'Specification-driven workflow: specify, review, revise, approve, develop, proposal check, apply, record.',
        '41 test suites with more than 2,100 test cases.'
      ]
    },
    techStack: [
      { name: 'PowerShell', role: { ca: "Llenguatge de l'eina de línia d'ordres (PowerShell 5.1).", es: 'Lenguaje de la herramienta de línea de comandos (PowerShell 5.1).', en: 'The language of the command-line tool (PowerShell 5.1).' } },
      { name: 'Claude Code', role: { ca: 'Orquestra el flux de treball.', es: 'Orquesta el flujo de trabajo.', en: 'Orchestrates the workflow.' } },
      { name: 'Ollama', role: { ca: 'Executa els models locals.', es: 'Ejecuta los modelos locales.', en: 'Runs the local models.' } },
      { name: 'Qwen3.5', role: { ca: 'Model local qwen3.5:9b.', es: 'Modelo local qwen3.5:9b.', en: 'Local model qwen3.5:9b.' } },
      { name: 'Qwen3.6', role: { ca: 'Model local qwen3.6:35b.', es: 'Modelo local qwen3.6:35b.', en: 'Local model qwen3.6:35b.' } },
      { name: 'Anthropic API', role: { ca: "Proveïdor remot opcional, només s'usa amb una activació explícita.", es: 'Proveedor remoto opcional, solo se usa con una activación explícita.', en: 'Optional remote provider, used only after an explicit opt-in.' } },
      { name: 'Git', role: { ca: 'Control de versions.', es: 'Control de versiones.', en: 'Version control.' } }
    ],
    metrics: [
      { value: '41', label: { ca: 'suites de proves', es: 'suites de pruebas', en: 'test suites' } },
      { value: '2100+', label: { ca: 'casos de prova', es: 'casos de prueba', en: 'test cases' } },
      { value: '9', label: { ca: 'fases, cadascuna tancada amb un QA independent', es: 'fases, cada una cerrada con un QA independiente', en: 'phases, each closed by an independent QA' } },
      { value: '2', label: { ca: 'models locals', es: 'modelos locales', en: 'local models' } }
    ],
    featured: true,
    order: 3,
    links: {
      repository: 'https://github.com/Josafe/AI-Dev-Harness'
    }
  },
  {
    slug: 'chatbot-multiagent-system',
    title: {
      ca: 'Chatbot Multiagent System',
      es: 'Chatbot Multiagent System',
      en: 'Chatbot Multiagent System'
    },
    description: {
      ca: 'Sistema amb múltiples agents AI per a la resolució de tasques complexes i la coordinació contextual.',
      es: 'Sistema con múltiples agentes de IA para la resolución de tareas complejas y la coordinación contextual.',
      en: 'System with multiple AI agents for solving complex tasks and contextual coordination.'
    },
    notes: {
      ca: ["Projecte final del curs d'especialització en IA i Big Data."],
      es: ['Proyecto final del curso de especialización en IA y Big Data.'],
      en: ['Final project of the specialisation course in AI & Big Data.']
    },
    category: 'ai-systems',
    context: 'academic',
    technologies: ['Python', 'LLMs', 'Agent Orchestration'],
    featured: true,
    order: 4,
    links: {
      repository: 'https://github.com/Josafe/TFM-Sistema-Chatbot-Multiagent'
    }
  },
  {
    slug: 'sme-management-pilot',
    title: {
      ca: 'SME Management Pilot',
      es: 'SME Management Pilot',
      en: 'SME Management Pilot'
    },
    description: {
      ca: 'Aplicació de gestió empresarial per a una empresa fictícia de manteniment i instal·lacions de 12 persones, desenvolupada com un monòlit modular amb Laravel 13, Filament 5 i PHP 8.3 sobre SQLite/PostgreSQL.',
      es: 'Aplicación de gestión empresarial para una empresa ficticia de mantenimiento e instalaciones de 12 personas, desarrollada como un monolito modular con Laravel 13, Filament 5 y PHP 8.3 sobre SQLite/PostgreSQL.',
      en: 'Business management application for a fictional 12-person maintenance and facilities company, built as a modular monolith with Laravel 13, Filament 5 and PHP 8.3 on SQLite/PostgreSQL.'
    },
    notes: {
      ca: [
        "L'empresa és un escenari de negoci fictici: no és un encàrrec de cap client real.",
        'El mòdul de gestió de clients està implementat; la resta de mòduls estan pendents.'
      ],
      es: [
        'La empresa es un escenario de negocio ficticio: no es un encargo de ningún cliente real.',
        'El módulo de gestión de clientes está implementado; el resto de módulos están pendientes.'
      ],
      en: [
        'The company is a fictional business scenario, not a commission from a real client.',
        'The Client Management module is implemented; the remaining modules are pending.'
      ]
    },
    status: 'in-development',
    category: 'business-software',
    context: 'personal',
    technologies: ['Laravel 13', 'Filament 5', 'PHP 8.3', 'SQLite', 'PostgreSQL'],
    featured: false,
    order: 5,
    links: {
      repository: 'https://github.com/Josafe/SME-Management-Pilot'
    }
  },
  {
    slug: 'ai-object-detection',
    title: {
      ca: 'AI Object Detection & Traffic Analysis',
      es: 'AI Object Detection & Traffic Analysis',
      en: 'AI Object Detection & Traffic Analysis'
    },
    description: {
      ca: "Projecte experimental de visió per computador que detecta i fa el seguiment d'objectes en vídeos, com ara vehicles, persones i animals, amb regions d'interès poligonals, comptadors de pas de línia, identificadors de seguiment i anotacions visuals de trajectòries.",
      es: 'Proyecto experimental de visión por computador que detecta y sigue objetos en vídeos, como vehículos, personas y animales, con regiones de interés poligonales, contadores de cruce de línea, identificadores de seguimiento y anotaciones visuales de trayectorias.',
      en: 'Experimental computer-vision project that detects and tracks objects in videos, including vehicles, people and animals, with polygon-based regions of interest, line-crossing counters, tracking IDs and visual trajectory annotations.'
    },
    notes: {
      ca: ['El repositori públic només conté una mostra parcial del codi: les dependències i els fitxers de models originals eren massa grans per pujar-los, de manera que no és una aplicació completa.'],
      es: ['El repositorio público solo contiene una muestra parcial del código: las dependencias y los archivos de modelos originales eran demasiado grandes para subirlos, por lo que no es una aplicación completa.'],
      en: ['The public repository contains only a partial code sample: the original dependencies and model files were too large to upload, so it is not a complete application.']
    },
    status: 'experimental',
    category: 'computer-vision',
    technologies: ['Python', 'Ultralytics YOLOv8', 'Supervision', 'OpenCV', 'NumPy', 'ByteTrack', 'CUDA'],
    featured: false,
    order: 6,
    links: {
      repository: 'https://github.com/Josafe/AI_Ultralytics_Supervision'
    }
  }
]
