// Textos da interface. O conteúdo das listas (projetos, setup, links e carreira) fica em data/, traduzido item a item
export const pt = {
  header: {
    logoAlt: 'Pedro Luca Prates — início',
    toggleTheme: 'Alternar entre tema claro e escuro',
    // No idioma de destino, para quem não entende o atual
    switchLanguage: 'Switch to English',
  },
  nav: {
    label: 'Principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    projects: 'Projetos',
    about: 'Sobre',
    contact: 'Contato',
    setup: 'Setup',
    links: 'Links',
  },
  scrollToTop: 'Voltar ao topo',
  breadcrumbHome: 'Início',
  hero: {
    intro:
      'Desenvolvo sistemas web e aplicativos, do banco de dados à interface. Hoje crio portais para a gestão pública na PROCEDE e meus próprios produtos: Tractus, Finances e Presenzo.',
    viewProjects: 'Ver projetos',
    contact: 'Falar comigo',
  },
  technologies: 'Tecnologias',
  apps: {
    title: 'Aplicativos',
    visit: (app: string) => `Conhecer o ${app}`,
    imageAlt: (app: string) => `Tela do ${app} no celular`,
  },
  projects: {
    title: 'Projetos',
    imageAlt: (project: string) => `Tela do projeto ${project}`,
    internal: 'Sistema interno, sem acesso público',
    viewMore: 'Ver mais no GitHub',
  },
  about: {
    title: 'Sobre mim',
    photoAlt: 'Foto de Pedro Luca Prates',
    // A idade entra entre os dois trechos
    beforeAge: 'Tenho ',
    afterAge:
      ' anos e programo desde 2018. Sou formado em Análise e Desenvolvimento de Sistemas e técnico em Informática para Internet pelo IF Baiano, em Guanambi.',
    work: 'Na PROCEDE, participei do planejamento e fui o responsável pelo desenvolvimento do novo portal municipal da empresa, que reúne transparência, Diário Oficial, licitações, ouvidoria e serviços públicos. Também atuo no GECOF, o sistema que administra e publica as informações desses portais.',
  },
  timeline: {
    title: 'Experiência',
    professional: 'Profissional',
    academic: 'Acadêmica',
  },
  period: {
    present: 'Presente',
    months: ['Jan.', 'Fev.', 'Mar.', 'Abr.', 'Mai.', 'Jun.', 'Jul.', 'Ago.', 'Set.', 'Out.', 'Nov.', 'Dez.'],
  },
  contact: {
    title: 'Contato',
    callToAction: 'Tem um projeto, uma ideia ou uma dúvida? Me manda uma mensagem.',
    whatsapp: 'Chamar no WhatsApp',
    email: 'Enviar e-mail',
    copyEmail: { idle: 'Copiar e-mail', copied: 'E-mail copiado' },
  },
  setup: {
    title: 'Setup',
    description:
      'Os equipamentos, ferramentas, livros e newsletters que Pedro Luca Prates usa no dia a dia como desenvolvedor.',
    imageSubtitle: 'Equipamentos, ferramentas, livros e newsletters',
    sections: 'Seções do setup',
  },
  links: {
    title: 'Links',
    description: 'Redes sociais, aplicativos e contato de Pedro Luca Prates.',
    imageSubtitle: 'Redes sociais, aplicativos e contato',
  },
}

// O inglês segue este formato: texto novo sem tradução não passa no TypeScript
export type Dictionary = typeof pt
