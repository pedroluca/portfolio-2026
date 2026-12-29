import type { Localized, Translatable } from '@/lib/i18n'

export interface TimelineItem {
  id: string
  title: Localized
  place: Translatable
  side: 'professional' | 'academic'
  start: [number, number] // [ano, mês 0-11]
  end?: [number, number] // undefined = presente
  isEvent?: true
}

// Usada nas duas versões da linha do tempo, que agrupam por ano de início
export const timelineItems: TimelineItem[] = [
  // ─── Acadêmico ─────────────────────────────────────────────────────────────
  {
    id: 'cna',
    side: 'academic',
    title: { pt: 'Curso de Inglês - CNA Master in English', en: 'English Course - CNA Master in English' },
    place: 'CNA • Guanambi, BA',
    start: [2016, 0],
    end: [2022, 11],
  },
  {
    id: 'em-tecnico',
    side: 'academic',
    title: {
      pt: 'Ensino Médio - Técnico em Informática para Internet',
      en: 'High School - Technical Diploma in Internet Computing',
    },
    place: { pt: 'IFBAIANO - Campus Guanambi', en: 'IFBAIANO - Guanambi Campus' },
    start: [2018, 0],
    end: [2021, 7],
  },
  {
    id: 'vila-ciencia',
    side: 'academic',
    title: { pt: 'Apresentação de Projeto - I Vila da Ciência', en: 'Project Presentation - I Vila da Ciência' },
    place: { pt: 'IFBAIANO - Campus Guanambi', en: 'IFBAIANO - Guanambi Campus' },
    start: [2018, 10],
    isEvent: true,
  },
  {
    id: 'ads',
    side: 'academic',
    title: {
      pt: 'Ensino Superior - Tecnologia em Análise e Desenvolvimento de Sistemas',
      en: 'College Degree - Systems Analysis and Development',
    },
    place: { pt: 'IFBAIANO - Campus Guanambi', en: 'IFBAIANO - Guanambi Campus' },
    start: [2022, 7],
    end: [2025, 2],
  },
  {
    id: '2-tenda-ciencia',
    side: 'academic',
    title: { pt: 'Apresentação de Projeto - II Tenda da Ciência', en: 'Project Presentation - II Tenda da Ciência' },
    place: { pt: 'IFBAIANO - Campus Guanambi', en: 'IFBAIANO - Guanambi Campus' },
    start: [2024, 3],
    isEvent: true,
  },
  {
    id: '1-tenda-ciencia',
    side: 'academic',
    title: { pt: 'Apresentação de Projeto - I Tenda da Ciência', en: 'Project Presentation - I Tenda da Ciência' },
    place: { pt: 'IFBAIANO - Campus Guanambi', en: 'IFBAIANO - Guanambi Campus' },
    start: [2023, 3],
    isEvent: true,
  },

  // ─── Profissional ──────────────────────────────────────────────────────────
  {
    id: 'estagio-suporte',
    side: 'professional',
    title: { pt: 'Estágio - Suporte em TI', en: 'Internship - IT Support' },
    place: 'VISDOM • Guanambi, BA',
    start: [2019, 5],
    end: [2020, 1],
  },
  {
    id: 'freelancer',
    side: 'professional',
    title: { pt: 'Desenvolvedor Web Fullstack', en: 'Fullstack Web Developer' },
    place: { pt: 'Freelancer • Brasil', en: 'Freelance • Brazil' },
    start: [2021, 7],
  },
  {
    id: 'hospital',
    side: 'professional',
    title: { pt: 'Técnico de Suporte em TI', en: 'IT Support Technician' },
    place: { pt: 'Hosp. Geral de Guanambi', en: 'Guanambi General Hospital' },
    start: [2021, 11],
    end: [2022, 7],
  },
  {
    id: 'estagio-dev-web',
    side: 'professional',
    title: { pt: 'Estágio - Desenvolvedor Web', en: 'Internship - Web Developer' },
    place: 'VISDOM • Guanambi, BA',
    start: [2024, 3],
    end: [2024, 5],
  },
  {
    id: 'estagio-dev-fullstack',
    side: 'professional',
    title: { pt: 'Estágio - Desenvolvedor Fullstack', en: 'Internship - Fullstack Developer' },
    place: 'VISDOM • Guanambi, BA',
    start: [2024, 11],
    end: [2025, 1],
  },
  {
    id: 'estagio-procede',
    side: 'professional',
    title: { pt: 'Estágio - Desenvolvedor Fullstack', en: 'Internship - Fullstack Developer' },
    place: 'PROCEDE • Salvador, BA',
    start: [2025, 5],
    end: [2025, 6],
  },
  {
    id: 'procede',
    side: 'professional',
    title: { pt: 'Desenvolvedor Fullstack', en: 'Fullstack Developer' },
    place: 'PROCEDE • Salvador, BA',
    start: [2025, 6],
  },
]
