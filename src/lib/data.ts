import type { L } from "./i18n";

export const profile = {
  name: "Juan Pedraza",
  email: "nachopedraza1905@gmail.com",
  location: { es: "Córdoba, Argentina", en: "Córdoba, Argentina" } as L,
  links: {
    linkedin: "https://www.linkedin.com/in/juanpedraza1905/",
    github: "https://github.com/nachopedraza1",
    whatsapp: "https://wa.me/5493513295515",
    youtube: "https://www.youtube.com/@nachirodev",
    barberapp: "https://barberbotapp.com",
  },
  cv: { es: "/cv/CV_Juan_Pedraza_ES.pdf", en: "/cv/CV_Juan_Pedraza_EN.pdf" } as L,
};

export const ui = {
  nav: {
    work: { es: "Proyectos", en: "Work" },
    barberapp: { es: "BarberApp", en: "BarberApp" },
    experience: { es: "Experiencia", en: "Experience" },
    contact: { es: "Contacto", en: "Contact" },
    cv: { es: "Descargar CV", en: "Download CV" },
  },
  hero: {
    status: { es: "Disponible para nuevos desafíos", en: "Open to new challenges" },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    lead: {
      es: "Construyo aplicaciones web end-to-end con TypeScript: microservicios, frontends rápidos e infraestructura en la nube.",
      en: "I build end-to-end web applications with TypeScript: microservices, fast frontends and cloud infrastructure.",
    },
    ctaWork: { es: "Ver proyectos", en: "See my work" },
    ctaEmail: { es: "Copiar email", en: "Copy email" },
    copied: { es: "¡Copiado!", en: "Copied!" },
    scroll: { es: "Scroll", en: "Scroll" },
  },
  about: {
    kicker: { es: "Sobre mí", en: "About" },
    title: {
      es: "Del modelo de datos al deploy, ",
      en: "From the data model to the deploy, ",
    },
    titleEm: { es: "sin perder el detalle.", en: "without losing the details." },
    body: {
      es: "Soy desarrollador Full Stack con más de 6 años de experiencia. Hoy trabajo en SYSTEL Global en una plataforma cloud que sincroniza balanzas comerciales con ERPs externos, y en paralelo creé BarberApp, un SaaS multi-tenant que usan barberías de tres países. Me muevo cómodo en todo el stack: diseño APIs y microservicios, armo interfaces cuidadas y despliego con Docker en AWS.",
      en: "I'm a Full Stack Developer with 6+ years of experience. Today I work at SYSTEL Global on a cloud platform that syncs retail scales with external ERPs, and on the side I built BarberApp, a multi-tenant SaaS used by barbershops in three countries. I'm comfortable across the whole stack: I design APIs and microservices, build polished interfaces and deploy with Docker on AWS.",
    },
  },
  stats: [
    { value: 6, suffix: "+", label: { es: "años de experiencia", en: "years of experience" } },
    { value: 30, suffix: "+", label: { es: "barberías usan BarberApp", en: "barbershops on BarberApp" } },
    { value: 3, suffix: "", label: { es: "países en producción", en: "countries in production" } },
    { value: 9, suffix: "", label: { es: "cursos certificados", en: "certified courses" } },
  ],
  barberapp: {
    kicker: { es: "Proyecto destacado", en: "Featured project" },
    title: { es: "BarberApp", en: "BarberApp" },
    sub: {
      es: "Un SaaS multi-tenant para barberías: turnos online, panel de gestión, portal de barberos y bot de WhatsApp.",
      en: "A multi-tenant SaaS for barbershops: online booking, admin panel, barber portal and a WhatsApp bot.",
    },
    galleryKicker: { es: "Recorrido por el producto", en: "Product tour" },
    galleryTitle: { es: "Pensado en cada detalle.", en: "Crafted down to the details." },
    visit: { es: "Visitar barberbotapp.com", en: "Visit barberbotapp.com" },
    techTitle: { es: "Lo que hay debajo", en: "Under the hood" },
  },
  experience: {
    kicker: { es: "Trayectoria", en: "Career" },
    title: { es: "Experiencia", en: "Experience" },
    present: { es: "Actualidad", en: "Present" },
  },
  projects: {
    kicker: { es: "Más trabajos", en: "More work" },
    title: { es: "Proyectos para clientes y propios", en: "Client and personal projects" },
    view: { es: "Ver", en: "View" },
  },
  testimonials: {
    kicker: { es: "Recomendaciones", en: "Recommendations" },
    title: { es: "Lo que dicen quienes trabajaron conmigo", en: "What people I've worked with say" },
    note: { es: "Recomendaciones de LinkedIn", en: "LinkedIn recommendations, originally in Spanish" },
  },
  contact: {
    kicker: { es: "Contacto", en: "Contact" },
    title: { es: "¿Construimos algo ", en: "Shall we build something " },
    titleEm: { es: "juntos?", en: "together?" },
    body: {
      es: "Estoy abierto a nuevas posiciones y proyectos. Escribime y te respondo a la brevedad.",
      en: "I'm open to new roles and projects. Drop me a line and I'll get back to you soon.",
    },
    footer: { es: "Diseñado y desarrollado por Juan Pedraza", en: "Designed and built by Juan Pedraza" },
  },
} satisfies Record<string, unknown>;

export const stack = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "React",
  "Next.js",
  "PostgreSQL",
  "RabbitMQ",
  "AWS",
  "Docker",
  "Redis",
  "Socket.IO",
  "TypeORM",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Redux",
  "Jest",
  "Nginx",
  "Grafana",
  "Linux",
];

export const barberTech: { title: L; body: L }[] = [
  {
    title: { es: "Arquitectura multi-tenant", en: "Multi-tenant architecture" },
    body: {
      es: "API core en NestJS, servidor de licencias, panel en Next.js y turnero en React + Vite, orquestados con Docker Compose detrás de Nginx.",
      en: "NestJS core API, licensing server, Next.js admin panel and React + Vite booking app, orchestrated with Docker Compose behind Nginx.",
    },
  },
  {
    title: { es: "Cero turnos superpuestos", en: "Zero double bookings" },
    body: {
      es: "Transacciones SERIALIZABLE en PostgreSQL y disponibilidad calculada por barbero, sucursal y zona horaria.",
      en: "SERIALIZABLE PostgreSQL transactions and availability computed per barber, branch and time zone.",
    },
  },
  {
    title: { es: "Auth como servicio", en: "Auth as a service" },
    body: {
      es: "JWT firmados con RSA, Google OAuth, 2FA (TOTP) y RBAC, con rate limiting, Helmet y validación de DTOs.",
      en: "RSA-signed JWTs, Google OAuth, 2FA (TOTP) and RBAC, with rate limiting, Helmet and DTO validation.",
    },
  },
  {
    title: { es: "Integraciones", en: "Integrations" },
    body: {
      es: "WhatsApp Cloud API con webhooks verificados por HMAC, Mercado Pago OAuth para señas y un asistente de reservas con LLM.",
      en: "WhatsApp Cloud API with HMAC-verified webhooks, Mercado Pago OAuth for deposits and an LLM booking assistant.",
    },
  },
  {
    title: { es: "Tiempo real", en: "Real time" },
    body: {
      es: "Agendas sincronizadas al instante con Socket.IO + Redis, recordatorios con cron jobs y tests con Jest.",
      en: "Schedules synced instantly with Socket.IO + Redis, cron-based reminders and Jest tests.",
    },
  },
];

export const gallery: { src: string; title: L; tag: L }[] = [
  { src: "/img/barberapp/02_admin_turns.jpg", title: { es: "Gestión de turnos", en: "Appointment management" }, tag: { es: "Panel admin", en: "Admin panel" } },
  { src: "/img/barberapp/03_admin_turns_calendar.jpg", title: { es: "Calendario semanal", en: "Weekly calendar" }, tag: { es: "Panel admin", en: "Admin panel" } },
  { src: "/img/barberapp/09_t1_servicio.jpg", title: { es: "Elegí el servicio", en: "Pick a service" }, tag: { es: "Turnero online", en: "Booking app" } },
  { src: "/img/barberapp/11_t3_fecha_hora.jpg", title: { es: "Día y hora", en: "Date and time" }, tag: { es: "Turnero online", en: "Booking app" } },
  { src: "/img/barberapp/12_t4_datos.jpg", title: { es: "Datos y seña", en: "Details and deposit" }, tag: { es: "Turnero online", en: "Booking app" } },
  { src: "/img/barberapp/15_barber_earnings.jpg", title: { es: "Ganancias del barbero", en: "Barber earnings" }, tag: { es: "Portal de barberos", en: "Barber portal" } },
  { src: "/img/barberapp/05_admin_barbers.jpg", title: { es: "Equipo y sucursales", en: "Team and branches" }, tag: { es: "Panel admin", en: "Admin panel" } },
];

export type Job = {
  company: string;
  role: L;
  start: L;
  end: L | null;
  meta: L;
  bullets: L[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "SYSTEL Global",
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    start: { es: "Abr 2025", en: "Apr 2025" },
    end: null,
    meta: { es: "Investigación y Desarrollo · Híbrido", en: "Research & Development · Hybrid" },
    bullets: [
      {
        es: "Plataforma cloud que conecta las balanzas de supermercados y sincroniza precios y datos de producto en todas las sucursales.",
        en: "Cloud platform that connects supermarket scales and syncs prices and product data across every store.",
      },
      {
        es: "Microservicios en NestJS con mensajería asíncrona sobre RabbitMQ e integraciones con ERPs externos.",
        en: "NestJS microservices with asynchronous messaging over RabbitMQ and integrations with external ERPs.",
      },
      {
        es: "Deploy con Docker en AWS (EC2, RDS, S3), APIs documentadas con OpenAPI y frontend en React.",
        en: "Docker deployments on AWS (EC2, RDS, S3), OpenAPI-documented APIs and a React frontend.",
      },
    ],
    stack: ["TypeScript", "NestJS", "React", "RabbitMQ", "AWS", "Docker", "Grafana"],
  },
  {
    company: "BarberApp",
    role: { es: "Creador y Full Stack Developer", en: "Founder & Full Stack Developer" },
    start: { es: "Oct 2025", en: "Oct 2025" },
    end: null,
    meta: { es: "SaaS propio · +30 barberías", en: "Own SaaS · 30+ barbershops" },
    bullets: [
      {
        es: "Diseño y desarrollo de todo el producto: arquitectura, backend, frontends, integraciones y deploy.",
        en: "Designed and built the whole product: architecture, backend, frontends, integrations and deployment.",
      },
      {
        es: "En producción en Panamá, México y Argentina.",
        en: "In production in Panama, Mexico and Argentina.",
      },
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    company: "Flexxus",
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    start: { es: "Abr 2024", en: "Apr 2024" },
    end: { es: "Abr 2025", en: "Apr 2025" },
    meta: { es: "ERP de gestión empresarial", en: "Business management ERP" },
    bullets: [
      {
        es: "Funcionalidades full stack en todos los módulos del ERP: React, Redux y Ant Design en el frontend y Node.js en el backend.",
        en: "Full stack features across every ERP module: React, Redux and Ant Design on the frontend, Node.js on the backend.",
      },
      {
        es: "Trabajo con UX en nuevos flujos, depuración y code reviews.",
        en: "Worked with UX on new flows, debugging and code reviews.",
      },
    ],
    stack: ["React", "Redux", "Node.js", "MySQL", "Firebird"],
  },
  {
    company: "DamageDevs",
    role: { es: "Full Stack Developer · Freelance", en: "Full Stack Developer · Freelance" },
    start: { es: "Ene 2020", en: "Jan 2020" },
    end: { es: "Abr 2024", en: "Apr 2024" },
    meta: { es: "Aplicaciones a medida", en: "Custom applications" },
    bullets: [
      {
        es: "Aplicaciones web y móviles para clientes, del relevamiento a producción: APIs REST con JWT y OAuth.",
        en: "Web and mobile apps for clients, from requirements to production: REST APIs with JWT and OAuth.",
      },
      {
        es: "Microservicios con Docker, CI/CD y pruebas automatizadas.",
        en: "Microservices with Docker, CI/CD and automated testing.",
      },
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "PostgreSQL", "Docker"],
  },
  {
    company: "Creativos Digitales",
    role: { es: "Profesor de JavaScript", en: "JavaScript Instructor" },
    start: { es: "Sep 2022", en: "Sep 2022" },
    end: { es: "Ago 2023", en: "Aug 2023" },
    meta: { es: "Docencia · Jornada parcial", en: "Teaching · Part-time" },
    bullets: [
      {
        es: "Clases de JavaScript, diseño de contenidos y proyectos prácticos, y seguimiento del progreso de los alumnos.",
        en: "Taught JavaScript, designed course content and hands-on projects, and tracked student progress.",
      },
    ],
    stack: ["JavaScript", "HTML", "CSS"],
  },
];

export const projects: { title: string; img: string; url: string; body: L; stack: string[] }[] = [
  {
    title: "Recibimientos CAB",
    img: "/img/projects/project-4.png",
    url: "https://recibimientos-app.vercel.app",
    body: {
      es: "Recaudación en tiempo real para la hinchada de Belgrano, con pagos automáticos por PayPal y Mercado Pago.",
      en: "Real-time fundraising for Belgrano fans, with automated PayPal and Mercado Pago payments.",
    },
    stack: ["Next.js", "MongoDB", "NextAuth"],
  },
  {
    title: "Belgrano e-Sports",
    img: "/img/projects/project-1.png",
    url: "https://belgranoesports.com.ar/",
    body: {
      es: "Plataforma del área de eSports de un club de fútbol, con panel para partidos, resultados y equipos.",
      en: "Platform for a football club's eSports team, with an admin panel for matches, results and rosters.",
    },
    stack: ["React", "Redux Toolkit", "Firebase"],
  },
  {
    title: "Kserver",
    img: "/img/projects/project-7.webp",
    url: "https://www.killaserver.xyz/",
    body: {
      es: "Plataforma con foco en seguridad: auth con múltiples proveedores, reCAPTCHA y pagos con Sellix.",
      en: "Security-focused platform: multi-provider auth, reCAPTCHA and Sellix payments.",
    },
    stack: ["Next.js", "MongoDB", "NextAuth"],
  },
  {
    title: "Bebo e-Market",
    img: "/img/projects/project-2.png",
    url: "https://bebodesign.com.ar/",
    body: {
      es: "Marketplace de diseños PSD con panel de administración y almacenamiento de imágenes en Cloudinary.",
      en: "PSD design marketplace with an admin panel and Cloudinary image storage.",
    },
    stack: ["React", "TypeScript", "Firebase"],
  },
  {
    title: "Protocol MU",
    img: "/img/projects/project-3.png",
    url: "https://www.guides.protocolmuonline.com/",
    body: {
      es: "Sitio con más de 40 guías de MU Online servidas desde una base de datos.",
      en: "Site with 40+ MU Online guides served from a database.",
    },
    stack: ["React", "Redux", "TypeScript"],
  },
  {
    title: "DamageDevs",
    img: "/img/projects/project-8.webp",
    url: "https://www.damagedevs.com.ar/",
    body: {
      es: "Sitio de mi estudio freelance, diseñado en Figma e integrado con WhatsApp.",
      en: "Website for my freelance studio, designed in Figma and integrated with WhatsApp.",
    },
    stack: ["Next.js", "TypeScript", "MUI"],
  },
  {
    title: "Teslo Shop",
    img: "/img/projects/project-10.webp",
    url: "https://www.youtube.com/watch?v=LvoYQl3oVZ0",
    body: {
      es: "E-commerce con panel de pedidos, autenticación propia y pagos con PayPal.",
      en: "E-commerce with an order dashboard, custom auth and PayPal payments.",
    },
    stack: ["Next.js", "MongoDB", "PayPal"],
  },
  {
    title: "Hylos y Perlas",
    img: "/img/projects/project-5.webp",
    url: "https://github.com/nachopedraza1",
    body: {
      es: "E-commerce de zapatillas con login social y pagos con Mercado Pago.",
      en: "Sneaker e-commerce with social login and Mercado Pago payments.",
    },
    stack: ["Next.js", "MongoDB", "Mercado Pago"],
  },
];

export const testimonials = [
  {
    name: "Abel Amieva",
    role: "Fullstack Developer",
    quote:
      "Tuve la oportunidad de trabajar junto a Ignacio en Flexxus como desarrolladores full stack, y puedo decir con total seguridad que es un excelente profesional y una gran persona.",
  },
  {
    name: "Mónica Sch",
    role: "IT Talent Acquisition",
    quote:
      "Perseverante, analítico, con orientación a resultados, siempre se brinda al máximo. Es un recurso valioso que sumará muchísimo a cualquier equipo.",
  },
  {
    name: "Rodrigo A. Muñoz",
    role: "QA",
    quote:
      "Tuve la oportunidad de trabajar con Juan Ignacio y puedo decir con total confianza que es un profesional excepcional.",
  },
  {
    name: "Gonzalo M",
    role: "Fullstack Developer",
    quote:
      "Demostró ser un profesional altamente capacitado para trabajar en equipo. Recomiendo ampliamente a Ignacio para cualquier tipo de proyecto.",
  },
];
