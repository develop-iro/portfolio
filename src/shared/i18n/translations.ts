export const ui = {
  en: {
    // Nav
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    // Hero
    'hero.badge': 'Senior Full Stack Developer',
    'hero.bio':
      'I build web applications end to end, from interfaces to APIs. I currently lead development at Why Ads Media as Tech Lead.',
    'hero.cta.projects': 'View Projects',
    'hero.cta.resume': 'Resume',
    'hero.scroll': 'Scroll down',
    // About
    'about.heading': 'About',
    'about.bio':
      'I specialise in frontend architecture. I design modular interfaces with React, TypeScript and Web Components, with a focus on accessibility and testing. I also lead a team of three interns.',
    'about.resume': 'View Resume',
    'about.download': 'Download PDF',
    // Skills
    'skills.heading': 'Skills',
    'skills.subtitle': 'Senior frontend stack, architecture, testing, accessibility and AI tooling',
    // Projects
    'projects.heading': 'Projects',
    'projects.subtitle': "Things I've built and shipped",
    'projects.liveDemo': 'Live Demo',
    'projects.repo': 'Repository',
    // Experience
    'exp.heading': 'Experience',
    'exp.present': 'Present',
    'exp.started': 'Started:',
    // Contact
    'contact.btn': 'Contact me',
    'contact.title': 'Get in Touch',
    'contact.subtitle': "I'll get back to you as soon as possible.",
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.success': 'Message sent! Talk soon.',
    'contact.close': 'Close',
    'contact.openLabel': 'Open contact form',
    'contact.err.name': 'Name is required.',
    'contact.err.email': 'Email is required.',
    'contact.err.emailInvalid': 'Please enter a valid email address.',
    'contact.err.message': 'Message is required.',
    'contact.err.generic': 'Something went wrong. Please try again.',
    // Resume page
    'resume.back': 'Back to Portfolio',
    'resume.download': 'Download PDF',
    'resume.summary': 'Summary',
    'resume.bio':
      'I develop web applications from the interface to the API, specialising in frontend architecture, testing and accessibility. As Tech Lead at Why Ads Media, I lead a team of three interns, coordinate technical priorities and guide decisions on architecture, code quality and release readiness.',
    'resume.experience': 'Experience',
    'resume.education': 'Education',
    'resume.certifications': 'Certifications',
    'resume.skills': 'Skills',
    'resume.contact': 'Contact',
    'resume.languages': 'Languages',
    'resume.print': 'Print',
    // Footer
    'footer.rights': 'All rights reserved.',
  },
  es: {
    // Nav
    'nav.about': 'Sobre mi',
    'nav.skills': 'Habilidades',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.contact': 'Contacto',
    // Hero
    'hero.badge': 'Senior Full Stack Developer',
    'hero.bio':
      'Desarrollo aplicaciones web de principio a fin, desde las interfaces hasta las API. Actualmente dirijo el desarrollo en Why Ads Media como Tech Lead.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.resume': 'Curriculum',
    'hero.scroll': 'Desplazate',
    // About
    'about.heading': 'Sobre mi',
    'about.bio':
      'Mi especialidad es la arquitectura frontend. Diseño interfaces modulares con React, TypeScript y Web Components, con especial atención a la accesibilidad y las pruebas. También dirijo un equipo de tres personas en prácticas.',
    'about.resume': 'Ver Curriculum',
    'about.download': 'Descargar PDF',
    // Skills
    'skills.heading': 'Habilidades',
    'skills.subtitle': 'Stack senior frontend, arquitectura, testing, accesibilidad y tooling con IA',
    // Projects
    'projects.heading': 'Proyectos',
    'projects.subtitle': 'Cosas que he construido y publicado',
    'projects.liveDemo': 'Demo en vivo',
    'projects.repo': 'Repositorio',
    // Experience
    'exp.heading': 'Experiencia',
    'exp.present': 'Presente',
    'exp.started': 'Inicio:',
    // Contact
    'contact.btn': 'Contactame',
    'contact.title': 'Ponte en contacto',
    'contact.subtitle': 'Te respondere lo antes posible.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo electronico',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar mensaje',
    'contact.sending': 'Enviando...',
    'contact.success': 'Mensaje enviado! Hablamos pronto.',
    'contact.close': 'Cerrar',
    'contact.openLabel': 'Abrir formulario de contacto',
    'contact.err.name': 'El nombre es obligatorio.',
    'contact.err.email': 'El correo electronico es obligatorio.',
    'contact.err.emailInvalid': 'Por favor, introduce un correo valido.',
    'contact.err.message': 'El mensaje es obligatorio.',
    'contact.err.generic': 'Algo salio mal. Por favor, intentalo de nuevo.',
    // Resume page
    'resume.back': 'Volver al Portfolio',
    'resume.download': 'Descargar PDF',
    'resume.summary': 'Resumen',
    'resume.bio':
      'Desarrollo aplicaciones web desde la interfaz hasta la API, con especialización en arquitectura frontend, pruebas y accesibilidad. Como Tech Lead en Why Ads Media, dirijo un equipo de tres personas en prácticas, coordino las prioridades técnicas y oriento las decisiones de arquitectura, calidad del código y preparación de entregas.',
    'resume.experience': 'Experiencia',
    'resume.education': 'Educacion',
    'resume.certifications': 'Certificaciones',
    'resume.skills': 'Habilidades',
    'resume.contact': 'Contacto',
    'resume.languages': 'Idiomas',
    'resume.print': 'Imprimir',
    // Footer
    'footer.rights': 'Todos los derechos reservados.',
  },
} as const;

export type Lang = keyof typeof ui;
export type UIKey = keyof typeof ui.en;

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}
