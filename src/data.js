// Todo el contenido del sitio. Los textos que cambian con el idioma van como { es, en };
// los componentes los leen ya traducidos con useData() (ver src/i18n.jsx).

export const profile = {
  name: 'Diedereich Alemán',
  fullName: 'Diedereich Alexander Alemán Martínez',
  role: { es: 'Desarrollador Backend, Web & IoT', en: 'Backend, Web & IoT Developer' },
  location: 'Managua, Nicaragua',
  email: 'diedereich.aleman311206@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daamaleman',
  github: 'https://github.com/daamaleman',
  intro: {
    es: 'Estudiante de tercer año de Ingeniería en Sistemas de Información en la UAM. Construyo APIs, aplicaciones web y móviles, y soluciones IoT, con rigor técnico y diseño minimalista.',
    en: 'Third-year Information Systems Engineering student at UAM. I build APIs, web and mobile apps, and IoT solutions, with technical rigor and minimalist design.',
  },
}

export const stats = [
  { value: 1, suffix: { es: '.er', en: 'st' }, label: { es: 'lugar UAM–UNICEF con Siento y Crezco', en: 'place at UAM–UNICEF with Siento y Crezco' } },
  { value: 2, suffix: '', label: { es: 'hackathons nacionales como líder o full-stack', en: 'national hackathons as team lead or full-stack' } },
  { value: 29, suffix: '', label: { es: 'migraciones versionadas en la API de Pío', en: 'versioned migrations in the Pío API' } },
  { value: 3, suffix: { es: '.er', en: 'rd' }, label: { es: 'año de Ingeniería en Sistemas', en: 'year of Systems Engineering' } },
]

export const featured = [
  {
    id: 'vitaltrace',
    index: '01',
    name: 'VitalTrace',
    tagline: {
      es: 'Seguimiento clínico continuo para pacientes crónicos.',
      en: 'Continuous clinical follow-up for chronic patients.',
    },
    role: 'Full-Stack Developer · QuantumMinds',
    year: '2026',
    award: 'Hackathon Nicaragua Kronos 2026',
    accent: '#4cc9c0',
    tint: 'radial-gradient(120% 90% at 70% 10%, rgba(76,201,192,.22), transparent 60%), radial-gradient(90% 80% at 10% 100%, rgba(1,34,71,.65), transparent 70%)',
    summary: {
      es: 'Ecosistema clínico con una API en Laravel que alimenta una SPA en Vue 3 para el equipo de salud y una app móvil para pacientes y familiares. Un mismo expediente, dos formas de cuidarlo.',
      en: 'A clinical ecosystem: a Laravel API powering a Vue 3 SPA for the care team and a mobile app for patients and their families. One medical record, two ways to look after it.',
    },
    bullets: [
      {
        es: 'Autenticación híbrida con Sanctum (cookie web + token móvil), activación por código y 6 roles.',
        en: 'Hybrid authentication with Sanctum (web cookie + mobile token), code-based activation and 6 roles.',
      },
      {
        es: 'Base de datos MySQL normalizada, API versionada y documentada, auditoría e i18n.',
        en: 'Normalized MySQL database, versioned and documented API, audit logging and i18n.',
      },
      {
        es: 'Despliegue en producción con Docker + Nginx, HTTPS y dominios en Namecheap.',
        en: 'Production deployment with Docker + Nginx, HTTPS and domains on Namecheap.',
      },
    ],
    stack: ['Laravel 10', 'PHP 8.2', 'Sanctum', 'MySQL', 'Vue 3', 'Pinia', 'Docker', 'Nginx'],
    links: [
      { label: 'Landing', href: 'https://vitaltrace.lat' },
      { label: { es: 'App web', en: 'Web app' }, href: 'https://app.vitaltrace.lat' },
    ],
  },
  {
    id: 'pio',
    index: '02',
    name: 'Siento y Crezco',
    tagline: {
      es: 'Pío: una app y una clase de educación socioemocional para las escuelas de Nicaragua.',
      en: 'Pío: an app and a social-emotional learning class for schools in Nicaragua.',
    },
    role: { es: 'Líder técnico · Backend & Frontend', en: 'Tech Lead · Backend & Frontend' },
    year: '2026',
    award: { es: '1.er lugar UAM–UNICEF', en: '1st place UAM–UNICEF' },
    accent: '#ff6b9a',
    tint: 'radial-gradient(110% 90% at 80% 0%, rgba(255,92,138,.28), transparent 60%), radial-gradient(90% 80% at 0% 100%, rgba(59,74,168,.5), transparent 70%)',
    summary: {
      es: 'Una clase semanal y una app móvil en español, inglés y miskito. Diseñé la API en Supabase que usan la app y el portal docente, y construí el portal web para docentes, dirección y orientación.',
      en: 'A weekly class and a mobile app in Spanish, English and Miskito. I designed the Supabase API used by both the app and the teacher portal, and built the web portal for teachers, principals and counselors.',
    },
    bullets: [
      {
        es: 'PostgreSQL con 29 migraciones, Edge Functions en TypeScript y Row Level Security por rol.',
        en: 'PostgreSQL with 29 migrations, TypeScript Edge Functions and role-based Row Level Security.',
      },
      {
        es: 'Login sin correo para estudiantes: código de clase + PIN con bcrypt y bloqueo por intentos.',
        en: 'Email-free student login: class code + PIN hashed with bcrypt, with lockout after failed attempts.',
      },
      {
        es: 'Privacidad de menores desde la base de datos, con pruebas pgTAP en GitHub Actions.',
        en: "Children's privacy enforced at the database level, with pgTAP tests on GitHub Actions.",
      },
      {
        es: 'Portal en React + TanStack Query con paneles por rol, reportes en Excel/PDF y QR para familias.',
        en: 'React + TanStack Query portal with role-based dashboards, Excel/PDF reports and QR codes for families.',
      },
    ],
    stack: ['Supabase', 'PostgreSQL', 'Edge Functions', 'RLS', 'pg_cron', 'pgTAP', 'React', 'TanStack Query'],
    links: [
      { label: 'Landing', href: 'https://pio.vitaltrace.lat' },
      { label: { es: 'Portal docente', en: 'Teacher portal' }, href: 'https://pio-portal.netlify.app' },
    ],
  },
  {
    id: 'mypetmatch',
    index: '03',
    name: 'MyPetMatch',
    tagline: {
      es: 'Adopción responsable, refugios y voluntariado en un solo lugar.',
      en: 'Responsible adoption, shelters and volunteering in one place.',
    },
    role: { es: 'Líder de equipo · Backend & Arquitectura', en: 'Team Lead · Backend & Architecture' },
    year: '2025',
    award: 'Hackathon Nicaragua 2025',
    accent: '#f57952',
    tint: 'radial-gradient(110% 90% at 75% 5%, rgba(245,121,82,.22), transparent 60%), radial-gradient(90% 80% at 5% 100%, rgba(5,112,108,.55), transparent 70%)',
    summary: {
      es: 'Plataforma web para conectar adoptantes con refugios. Lideré al equipo PhantomCoders (5 personas) y estuve a cargo del backend y la arquitectura del sistema.',
      en: 'A web platform that connects adopters with shelters. I led the PhantomCoders team (5 people) and owned the backend and system architecture.',
    },
    bullets: [
      {
        es: 'Backend en Laravel con Eloquent y autenticación con redirección por rol (adoptante, organización, admin).',
        en: 'Laravel backend with Eloquent and role-based login redirects (adopter, organization, admin).',
      },
      {
        es: 'Middleware por permisos y modelo relacional en MySQL: mascotas, solicitudes, donaciones y eventos.',
        en: 'Permission middleware and a relational MySQL model: pets, applications, donations and events.',
      },
      {
        es: 'Frontend con Blade, Tailwind y Vite; dominio y DNS gestionados en Namecheap.',
        en: 'Frontend with Blade, Tailwind and Vite; domain and DNS managed on Namecheap.',
      },
    ],
    stack: ['Laravel', 'PHP 8.3', 'MySQL', 'Blade', 'Tailwind CSS', 'Vite', 'MVC'],
    links: [{ label: { es: 'Repositorio', en: 'Repository' }, href: 'https://github.com/daamaleman/MyPetMatch' }],
  },
  {
    id: 'solmaforo',
    index: '04',
    name: 'Solmáforo',
    tagline: {
      es: 'Un semáforo de radiación UV con dashboard en vivo.',
      en: 'A UV radiation traffic light with a live dashboard.',
    },
    role: 'IoT · Firmware & Dashboard',
    year: '',
    award: { es: 'Prototipo académico · UAM', en: 'Academic prototype · UAM' },
    accent: '#ffc14d',
    tint: 'radial-gradient(100% 90% at 80% 0%, rgba(255,193,77,.24), transparent 60%), radial-gradient(90% 80% at 0% 100%, rgba(30,40,90,.6), transparent 70%)',
    summary: {
      es: 'Un Arduino UNO R4 WiFi mide el índice UV con un fotodiodo diferencial, enciende el relé del nivel de riesgo de la OMS y envía cada lectura por Wi-Fi a un dashboard que se actualiza en vivo.',
      en: 'An Arduino UNO R4 WiFi measures the UV index with a differential photodiode, switches on the relay for the matching WHO risk level and sends every reading over Wi-Fi to a dashboard that updates live.',
    },
    bullets: [
      {
        es: 'Firmware en C++: lectura diferencial, calibración y ajuste no lineal del índice UV.',
        en: 'C++ firmware: differential reading, calibration and non-linear fitting of the UV index.',
      },
      {
        es: 'Salida local en OLED SSD1306 y 5 relés de color, uno por nivel de riesgo.',
        en: 'Local output on an SSD1306 OLED and 5 colored relays, one per risk level.',
      },
      {
        es: 'Backend Flask + Socket.IO que retransmite cada lectura en menos de un segundo.',
        en: 'Flask + Socket.IO backend that relays each reading in under a second.',
      },
    ],
    stack: ['Arduino', 'C++', { es: 'Sensor UV', en: 'UV sensor' }, 'OLED SSD1306', 'Flask', 'Socket.IO', 'Chart.js'],
    links: [{ label: 'GitHub', href: 'https://github.com/daamaleman' }],
  },
]

export const otherProjects = [
  {
    name: 'MindTrackAPI',
    kind: { es: 'API REST', en: 'REST API' },
    text: {
      es: 'API en Spring Boot con arquitectura por capas y PostgreSQL, desplegada en producción en Render.',
      en: 'Spring Boot API with a layered architecture and PostgreSQL, deployed to production on Render.',
    },
    stack: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'Maven'],
  },
  {
    name: 'HabitFlow',
    kind: { es: 'App Android nativa', en: 'Native Android app' },
    text: {
      es: 'Seguimiento de hábitos con Jetpack Compose y Material 3, bajo arquitectura MVVM.',
      en: 'Habit tracking built with Jetpack Compose and Material 3, following an MVVM architecture.',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM'],
  },
]

// Tipos de experiencia: la etiqueta cambia con el idioma, el color va por `kind`.
export const kinds = {
  work: { label: { es: 'Trabajo', en: 'Work' }, color: '#7dd3fc' },
  edu: { label: { es: 'Educación', en: 'Education' }, color: '#c6f36d' },
  lead: { label: { es: 'Liderazgo', en: 'Leadership' }, color: '#fbbf24' },
  company: { label: { es: 'Empresa', en: 'Company' }, color: '#00d4ff' },
}

// Ordered from oldest to newest.
export const experience = [
  {
    id: 'kw',
    year: '2022',
    period: { es: 'Dic 2022 — Jun 2023', en: 'Dec 2022 — Jun 2023' },
    kind: 'work',
    short: 'Keller Williams',
    title: { es: 'Diseñador gráfico para redes', en: 'Social Media Graphic Designer' },
    org: { es: 'Keller Williams · Nicaragua (remoto)', en: 'Keller Williams · Nicaragua (remote)' },
    text: {
      es: 'Contenido gráfico alineado con la identidad de marca y apoyo en la presencia digital de la empresa.',
      en: "On-brand graphic content and support for the company's digital presence.",
    },
  },
  {
    id: 'uam',
    year: '2024',
    period: { es: '2024 — Hoy', en: '2024 — Present' },
    kind: 'edu',
    short: { es: 'Ingeniería en la UAM', en: 'Engineering at UAM' },
    title: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' },
    org: { es: 'Universidad Americana (UAM)', en: 'Universidad Americana (UAM)' },
    text: {
      es: 'Tercer año. Enfoque en desarrollo backend, aplicaciones web y móviles, y sistemas IoT.',
      en: 'Third year. Focused on backend development, web and mobile apps, and IoT systems.',
    },
  },
  {
    id: 'artemis',
    year: '2024',
    period: { es: 'Mar 2024 — Hoy', en: 'Mar 2024 — Present' },
    kind: 'lead',
    short: 'Artemis-Devs',
    title: { es: 'Fundador y coordinador', en: 'Founder & Coordinator' },
    org: { es: 'Comunidad Artemis-Devs', en: 'Artemis-Devs Community' },
    text: {
      es: 'Comunidad estudiantil de aprendizaje colaborativo. Conferencias, bootcamps, reforzamientos y proyectos multidisciplinarios, en alianza con la Facultad de Ingeniería y la Dirección de Innovación de la UAM.',
      en: "A student community for collaborative learning. Talks, bootcamps, study sessions and multidisciplinary projects, in partnership with UAM's School of Engineering and Office of Innovation.",
    },
  },
  {
    id: 'costavista',
    year: '2024',
    period: { es: 'Nov 2024', en: 'Nov 2024' },
    kind: 'work',
    short: 'Costa Vista',
    title: { es: 'Desarrollo web en WordPress', en: 'WordPress Web Developer' },
    org: { es: 'Costa Vista · Costa Rica (remoto)', en: 'Costa Vista · Costa Rica (remote)' },
    text: {
      es: 'Diseño y desarrollo del sitio oficial: responsive, plugins, UX, y gestión de dominio, hosting y DNS en Hostinger.',
      en: 'Designed and built the official website: responsive layout, plugins, UX, plus domain, hosting and DNS management on Hostinger.',
    },
  },
  {
    id: 'nexcore',
    year: '2026',
    period: { es: '2026 — Hoy', en: '2026 — Present' },
    kind: 'company',
    short: 'NexCore',
    title: { es: 'Fundador y desarrollador freelance', en: 'Founder & Freelance Developer' },
    org: 'NexCore · Software Solutions',
    text: {
      es: 'Software a la medida para pequeñas empresas: apps Android, plataformas web, sistemas de gestión, automatización con IoT y backend.',
      en: 'Custom software for small businesses: Android apps, web platforms, management systems, IoT automation and backend.',
    },
  },
]

export const skills = [
  { area: 'Backend & APIs', items: ['Laravel', 'Spring Boot', 'Supabase', 'Edge Functions', 'REST', 'JWT', 'Sanctum', '.NET'] },
  { area: 'Web', items: ['React', 'Vue 3', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Blade', 'WordPress'] },
  { area: { es: 'Móvil', en: 'Mobile' }, items: ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM'] },
  { area: { es: 'Datos', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Row Level Security', 'pg_cron', 'pgTAP'] },
  { area: 'IoT & Hardware', items: ['Arduino', 'Raspberry Pi', 'C / C++', { es: 'Sensores', en: 'Sensors' }, 'Linux'] },
  { area: 'DevOps', items: ['Docker', 'Nginx', 'GitHub Actions', 'Render', 'Netlify', 'DNS'] },
]

export const languages = ['PHP', 'TypeScript', 'JavaScript', 'Java', 'Kotlin', 'Python', 'C#', 'C++', 'C', 'SQL']

export const certifications = [
  {
    title: { es: 'Raspberry Pi IoT, Domótica y Protocolos de Comunicación', en: 'Raspberry Pi IoT, Home Automation and Communication Protocols' },
    org: 'Universidad del Rosario · Bogotá',
    year: '2026 · 48 h',
  },
  {
    title: { es: 'Manejo de la Plataforma Arduino', en: 'Working with the Arduino Platform' },
    org: 'Universidad Americana (UAM)',
    year: { es: 'Proyecto: Solmáforo', en: 'Project: Solmáforo' },
  },
]

const waText = {
  es: '¡Hola Diedereich! Vi tu portafolio y me gustaría hablar sobre un proyecto.',
  en: "Hi Diedereich! I saw your portfolio and I'd like to talk about a project.",
}

export const whatsapp = {
  display: '+505 8896-3488',
  href: {
    es: 'https://wa.me/50588963488?text=' + encodeURIComponent(waText.es),
    en: 'https://wa.me/50588963488?text=' + encodeURIComponent(waText.en),
  },
}

export const nexcore = {
  name: 'NexCore',
  tagline: 'Software Solutions',
  instagram: 'https://www.instagram.com/nexcore.dev',
  services: [
    {
      id: 'mobile',
      icon: 'phone',
      title: { es: 'Apps móviles', en: 'Mobile apps' },
      sub: 'Android',
      color: '#22d3ee',
      text: {
        es: 'Aplicaciones nativas que ponen tu negocio en el celular de tus clientes.',
        en: "Native apps that put your business on your customers' phones.",
      },
      bullets: [
        { es: 'Catálogos y pedidos', en: 'Catalogs and orders' },
        { es: 'Reservas y citas', en: 'Bookings and appointments' },
        { es: 'Notificaciones push', en: 'Push notifications' },
        { es: 'Modo offline', en: 'Offline mode' },
      ],
      stack: ['Kotlin', 'Android SDK', 'Room', 'Retrofit'],
    },
    {
      id: 'web',
      icon: 'web',
      title: { es: 'Desarrollo web', en: 'Web development' },
      sub: { es: 'Web & plataformas', en: 'Web & platforms' },
      color: '#a78bfa',
      text: {
        es: 'Desde páginas corporativas hasta plataformas con panel de administración.',
        en: 'From company websites to full platforms with an admin panel.',
      },
      bullets: [
        { es: 'Sitios corporativos', en: 'Company websites' },
        { es: 'Tiendas online', en: 'Online stores' },
        { es: 'Paneles de administración', en: 'Admin dashboards' },
        { es: 'Hosting y despliegue', en: 'Hosting and deployment' },
      ],
      stack: ['Laravel', 'React', 'WordPress', 'MySQL'],
    },
    {
      id: 'desktop',
      icon: 'desktop',
      title: { es: 'Software de gestión', en: 'Management software' },
      sub: { es: 'Escritorio', en: 'Desktop' },
      color: '#4ade80',
      text: {
        es: 'Sistemas que se instalan en tu PC para gestionar tu operación.',
        en: 'Systems installed on your PC to run your day-to-day operations.',
      },
      bullets: [
        { es: 'Control de inventario', en: 'Inventory control' },
        { es: 'Facturación y ventas (POS)', en: 'Invoicing and sales (POS)' },
        { es: 'Reportes y estadísticas', en: 'Reports and statistics' },
        { es: 'Funciona sin internet', en: 'Works offline' },
      ],
      stack: ['C#', '.NET / WinForms', 'SQL Server', 'SQLite'],
    },
    {
      id: 'iot',
      icon: 'chip',
      title: { es: 'Automatización', en: 'Automation' },
      sub: '& IoT',
      color: '#fbbf24',
      text: {
        es: 'Hardware y software para monitorear y automatizar procesos físicos.',
        en: 'Hardware and software to monitor and automate physical processes.',
      },
      bullets: [
        { es: 'Sensores de temperatura y humedad', en: 'Temperature and humidity sensors' },
        { es: 'Alertas en tiempo real', en: 'Real-time alerts' },
        { es: 'Dashboard web + móvil', en: 'Web + mobile dashboard' },
        { es: 'Relés y actuadores', en: 'Relays and actuators' },
      ],
      stack: ['Arduino', 'Raspberry Pi', 'C / C++', 'MQTT'],
    },
    {
      id: 'backend',
      icon: 'db',
      title: { es: 'Backend & datos', en: 'Backend & data' },
      sub: { es: 'APIs e integración', en: 'APIs & integration' },
      color: '#f472b6',
      text: {
        es: 'La capa de lógica que conecta tus sistemas y ordena tus datos.',
        en: 'The logic layer that connects your systems and keeps your data in order.',
      },
      bullets: [
        { es: 'APIs REST', en: 'REST APIs' },
        { es: 'Diseño de bases de datos', en: 'Database design' },
        { es: 'Migración de datos', en: 'Data migration' },
        { es: 'Integración entre sistemas', en: 'System integration' },
      ],
      stack: ['PostgreSQL', 'Java', 'Python', 'REST'],
    },
  ],
}
