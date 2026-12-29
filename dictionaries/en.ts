import type { Dictionary } from './pt'

export const en: Dictionary = {
  header: {
    logoAlt: 'Pedro Luca Prates — home',
    toggleTheme: 'Toggle between light and dark theme',
    switchLanguage: 'Mudar para português',
  },
  nav: {
    label: 'Main',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    setup: 'Setup',
    links: 'Links',
  },
  scrollToTop: 'Back to top',
  breadcrumbHome: 'Home',
  hero: {
    intro:
      'I build web systems and apps, from the database to the interface. Today I create public administration portals at PROCEDE and my own products: Tractus, Finances and Presenzo.',
    viewProjects: 'View projects',
    contact: 'Get in touch',
  },
  technologies: 'Technologies',
  apps: {
    title: 'Apps',
    visit: (app) => `Discover ${app}`,
    imageAlt: (app) => `${app} screen on a phone`,
  },
  projects: {
    title: 'Projects',
    imageAlt: (project) => `Screenshot of the ${project} project`,
    internal: 'Internal system, not publicly available',
    viewMore: 'See more on GitHub',
  },
  about: {
    title: 'About me',
    photoAlt: 'Photo of Pedro Luca Prates',
    beforeAge: "I'm ",
    afterAge:
      ' years old and have been coding since 2018. I have a degree in Systems Analysis and Development and a technical diploma in Internet Computing, both from IF Baiano, in Guanambi, Brazil.',
    work: "At PROCEDE, I took part in the planning and was responsible for the development of the company's new municipal portal, which brings together transparency data, the official gazette, public tenders, the ombudsman's office and public services. I also work on GECOF, the system that manages and publishes the information on these portals.",
  },
  timeline: {
    title: 'Experience',
    professional: 'Professional',
    academic: 'Academic',
  },
  period: {
    present: 'Present',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  contact: {
    title: 'Contact',
    callToAction: 'Have a project, an idea or a question? Send me a message.',
    whatsapp: 'Message me on WhatsApp',
    email: 'Send an email',
    copyEmail: { idle: 'Copy email', copied: 'Email copied' },
  },
  setup: {
    title: 'Setup',
    description: 'The equipment, tools, books and newsletters Pedro Luca Prates uses every day as a developer.',
    imageSubtitle: 'Equipment, tools, books and newsletters',
    sections: 'Setup sections',
  },
  links: {
    title: 'Links',
    description: 'Social media, apps and contact details of Pedro Luca Prates.',
    imageSubtitle: 'Social media, apps and contact',
  },
}
