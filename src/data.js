export const profile = {
  name: 'Diedereich Alemán',
  fullName: 'Diedereich Alexander Alemán Martínez',
  role: 'Desarrollador Backend, Web & IoT',
  location: 'Managua, Nicaragua',
  email: 'diedereich.aleman311206@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daamaleman',
  github: 'https://github.com/daamaleman',
  intro:
    'Estudiante de tercer año de Ingeniería en Sistemas de Información en la UAM. Construyo APIs, aplicaciones web y móviles, y soluciones IoT, con rigor técnico y diseño minimalista.',
}

export const stats = [
  { value: 1, prefix: '', suffix: '.er', label: 'lugar UAM–UNICEF con Siento y Crezco' },
  { value: 2, prefix: '', suffix: '', label: 'hackathons nacionales como líder o full-stack' },
  { value: 29, prefix: '', suffix: '', label: 'migraciones versionadas en la API de Pío' },
  { value: 3, prefix: '', suffix: '.er', label: 'año de Ingeniería en Sistemas' },
]

export const featured = [
  {
    id: 'vitaltrace',
    index: '01',
    name: 'VitalTrace',
    tagline: 'Seguimiento clínico continuo para pacientes crónicos.',
    role: 'Full-Stack Developer · QuantumMinds',
    year: '2026',
    award: 'Hackathon Nicaragua Kronos 2026',
    accent: '#4cc9c0',
    tint: 'radial-gradient(120% 90% at 70% 10%, rgba(76,201,192,.22), transparent 60%), radial-gradient(90% 80% at 10% 100%, rgba(1,34,71,.65), transparent 70%)',
    summary:
      'Ecosistema clínico con una API en Laravel que alimenta una SPA en Vue 3 para el equipo de salud y una app móvil para pacientes y familiares. Un mismo expediente, dos formas de cuidarlo.',
    bullets: [
      'Autenticación híbrida con Sanctum (cookie web + token móvil), activación por código y 6 roles.',
      'Base de datos MySQL normalizada, API versionada y documentada, auditoría e i18n.',
      'Despliegue en producción con Docker + Nginx, HTTPS y dominios en Namecheap.',
    ],
    stack: ['Laravel 10', 'PHP 8.2', 'Sanctum', 'MySQL', 'Vue 3', 'Pinia', 'Docker', 'Nginx'],
    links: [
      { label: 'Landing', href: 'https://vitaltrace.lat' },
      { label: 'App web', href: 'https://app.vitaltrace.lat' },
    ],
  },
  {
    id: 'pio',
    index: '02',
    name: 'Siento y Crezco',
    tagline: 'Pío: una app y una clase de educación socioemocional para las escuelas de Nicaragua.',
    role: 'Líder técnico · Backend & Frontend',
    year: '2026',
    award: '1.er lugar UAM–UNICEF',
    accent: '#ff6b9a',
    tint: 'radial-gradient(110% 90% at 80% 0%, rgba(255,92,138,.28), transparent 60%), radial-gradient(90% 80% at 0% 100%, rgba(59,74,168,.5), transparent 70%)',
    summary:
      'Una clase semanal y una app móvil en español, inglés y miskito. Diseñé la API en Supabase que usan la app y el portal docente, y construí el portal web para docentes, dirección y orientación.',
    bullets: [
      'PostgreSQL con 29 migraciones, Edge Functions en TypeScript y Row Level Security por rol.',
      'Login sin correo para estudiantes: código de clase + PIN con bcrypt y bloqueo por intentos.',
      'Privacidad de menores desde la base de datos, con pruebas pgTAP en GitHub Actions.',
      'Portal en React + TanStack Query con paneles por rol, reportes en Excel/PDF y QR para familias.',
    ],
    stack: ['Supabase', 'PostgreSQL', 'Edge Functions', 'RLS', 'pg_cron', 'pgTAP', 'React', 'TanStack Query'],
    links: [{ label: 'Portal docente', href: 'https://pio-portal.netlify.app' }],
  },
  {
    id: 'mypetmatch',
    index: '03',
    name: 'MyPetMatch',
    tagline: 'Adopción responsable, refugios y voluntariado en un solo lugar.',
    role: 'Líder de equipo · Backend & Arquitectura',
    year: '2025',
    award: 'Hackathon Nicaragua 2025',
    accent: '#f57952',
    tint: 'radial-gradient(110% 90% at 75% 5%, rgba(245,121,82,.22), transparent 60%), radial-gradient(90% 80% at 5% 100%, rgba(5,112,108,.55), transparent 70%)',
    summary:
      'Plataforma web para conectar adoptantes con refugios. Lideré al equipo PhantomCoders (5 personas) y estuve a cargo del backend y la arquitectura del sistema.',
    bullets: [
      'Backend en Laravel con Eloquent y autenticación con redirección por rol (adoptante, organización, admin).',
      'Middleware por permisos y modelo relacional en MySQL: mascotas, solicitudes, donaciones y eventos.',
      'Frontend con Blade, Tailwind y Vite; dominio y DNS gestionados en Namecheap.',
    ],
    stack: ['Laravel', 'PHP 8.3', 'MySQL', 'Blade', 'Tailwind CSS', 'Vite', 'MVC'],
    links: [{ label: 'Repositorio', href: 'https://github.com/daamaleman/MyPetMatch' }],
  },
  {
    id: 'solmaforo',
    index: '04',
    name: 'Solmáforo',
    tagline: 'Un semáforo de radiación UV con dashboard en vivo.',
    role: 'IoT · Firmware & Dashboard',
    year: '',
    award: 'Prototipo académico · UAM',
    accent: '#ffc14d',
    tint: 'radial-gradient(100% 90% at 80% 0%, rgba(255,193,77,.24), transparent 60%), radial-gradient(90% 80% at 0% 100%, rgba(30,40,90,.6), transparent 70%)',
    summary:
      'Un Arduino UNO R4 WiFi mide el índice UV con un fotodiodo diferencial, enciende el relé del nivel de riesgo de la OMS y envía cada lectura por Wi-Fi a un dashboard que se actualiza en vivo.',
    bullets: [
      'Firmware en C++: lectura diferencial, calibración y ajuste no lineal del índice UV.',
      'Salida local en OLED SSD1306 y 5 relés de color, uno por nivel de riesgo.',
      'Backend Flask + Socket.IO que retransmite cada lectura en menos de un segundo.',
    ],
    stack: ['Arduino', 'C++', 'Sensor UV', 'OLED SSD1306', 'Flask', 'Socket.IO', 'Chart.js'],
    links: [{ label: 'GitHub', href: 'https://github.com/daamaleman' }],
  },
]

export const otherProjects = [
  {
    name: 'MindTrackAPI',
    kind: 'API REST',
    text: 'API en Spring Boot con arquitectura por capas y PostgreSQL, desplegada en producción en Render.',
    stack: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'Maven'],
  },
  {
    name: 'HabitFlow',
    kind: 'App Android nativa',
    text: 'Seguimiento de hábitos con Jetpack Compose y Material 3, bajo arquitectura MVVM.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM'],
  },
]

// Ordered from oldest to newest.
export const experience = [
  {
    year: '2022',
    period: 'Dic 2022 — Jun 2023',
    kind: 'Trabajo',
    short: 'Keller Williams',
    title: 'Diseñador gráfico para redes',
    org: 'Keller Williams · Nicaragua (remoto)',
    text: 'Contenido gráfico alineado con la identidad de marca y apoyo en la presencia digital de la empresa.',
  },
  {
    year: '2024',
    period: '2024 — Hoy',
    kind: 'Educación',
    short: 'Ingeniería en la UAM',
    title: 'Ingeniería en Sistemas de Información',
    org: 'Universidad Americana (UAM)',
    text: 'Tercer año. Enfoque en desarrollo backend, aplicaciones web y móviles, y sistemas IoT.',
  },
  {
    year: '2024',
    period: 'Mar 2024 — Hoy',
    kind: 'Liderazgo',
    short: 'Artemis-Devs',
    title: 'Fundador y coordinador',
    org: 'Comunidad Artemis-Devs',
    text: 'Comunidad estudiantil de aprendizaje colaborativo. Conferencias, bootcamps, reforzamientos y proyectos multidisciplinarios, en alianza con la Facultad de Ingeniería y la Dirección de Innovación de la UAM.',
  },
  {
    year: '2024',
    period: 'Nov 2024',
    kind: 'Trabajo',
    short: 'Costa Vista',
    title: 'Desarrollo web en WordPress',
    org: 'Costa Vista · Costa Rica (remoto)',
    text: 'Diseño y desarrollo del sitio oficial: responsive, plugins, UX, y gestión de dominio, hosting y DNS en Hostinger.',
  },
  {
    year: '2026',
    period: '2026 — Hoy',
    kind: 'Empresa',
    short: 'NexCore',
    title: 'Fundador y desarrollador freelance',
    org: 'NexCore · Software Solutions',
    text: 'Software a la medida para pequeñas empresas: apps Android, plataformas web, sistemas de gestión, automatización con IoT y backend.',
  },
]

export const skills = [
  { area: 'Backend & APIs', items: ['Laravel', 'Spring Boot', 'Supabase', 'Edge Functions', 'REST', 'JWT', 'Sanctum', '.NET'] },
  { area: 'Web', items: ['React', 'Vue 3', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Blade', 'WordPress'] },
  { area: 'Móvil', items: ['React Native', 'Expo', 'Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM'] },
  { area: 'Datos', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Row Level Security', 'pg_cron', 'pgTAP'] },
  { area: 'IoT & Hardware', items: ['Arduino', 'Raspberry Pi', 'C / C++', 'Sensores', 'Linux'] },
  { area: 'DevOps', items: ['Docker', 'Nginx', 'GitHub Actions', 'Render', 'Netlify', 'DNS'] },
]

export const languages = ['PHP', 'TypeScript', 'JavaScript', 'Java', 'Kotlin', 'Python', 'C#', 'C++', 'C', 'SQL']

export const certifications = [
  { title: 'Raspberry Pi IoT, Domótica y Protocolos de Comunicación', org: 'Universidad del Rosario · Bogotá', year: '2026 · 48 h' },
  { title: 'Manejo de la Plataforma Arduino', org: 'Universidad Americana (UAM)', year: 'Proyecto: Solmáforo' },
]

export const whatsapp = {
  display: '+505 8896-3488',
  href: 'https://wa.me/50588963488?text=' + encodeURIComponent('¡Hola Diedereich! Vi tu portafolio y me gustaría hablar sobre un proyecto.'),
}

export const nexcore = {
  name: 'NexCore',
  tagline: 'Software Solutions',
  instagram: 'https://www.instagram.com/nexcore.dev',
  services: [
    {
      icon: 'phone',
      title: 'Apps móviles',
      sub: 'Android',
      color: '#22d3ee',
      text: 'Aplicaciones nativas que ponen tu negocio en el celular de tus clientes.',
      bullets: ['Catálogos y pedidos', 'Reservas y citas', 'Notificaciones push', 'Modo offline'],
      stack: ['Kotlin', 'Android SDK', 'Room', 'Retrofit'],
    },
    {
      icon: 'web',
      title: 'Desarrollo web',
      sub: 'Web & plataformas',
      color: '#a78bfa',
      text: 'Desde páginas corporativas hasta plataformas con panel de administración.',
      bullets: ['Sitios corporativos', 'Tiendas online', 'Paneles de administración', 'Hosting y despliegue'],
      stack: ['Laravel', 'React', 'WordPress', 'MySQL'],
    },
    {
      icon: 'desktop',
      title: 'Software de gestión',
      sub: 'Escritorio',
      color: '#4ade80',
      text: 'Sistemas que se instalan en tu PC para gestionar tu operación.',
      bullets: ['Control de inventario', 'Facturación y ventas (POS)', 'Reportes y estadísticas', 'Funciona sin internet'],
      stack: ['C#', '.NET / WinForms', 'SQL Server', 'SQLite'],
    },
    {
      icon: 'chip',
      title: 'Automatización',
      sub: '& IoT',
      color: '#fbbf24',
      text: 'Hardware y software para monitorear y automatizar procesos físicos.',
      bullets: ['Sensores de temperatura y humedad', 'Alertas en tiempo real', 'Dashboard web + móvil', 'Relés y actuadores'],
      stack: ['Arduino', 'Raspberry Pi', 'C / C++', 'MQTT'],
    },
    {
      icon: 'db',
      title: 'Backend & datos',
      sub: 'APIs e integración',
      color: '#f472b6',
      text: 'La capa de lógica que conecta tus sistemas y ordena tus datos.',
      bullets: ['APIs REST', 'Diseño de bases de datos', 'Migración de datos', 'Integración entre sistemas'],
      stack: ['PostgreSQL', 'Java', 'Python', 'REST'],
    },
  ],
}
