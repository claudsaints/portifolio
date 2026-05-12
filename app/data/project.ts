import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiFigma,
  SiMysql,
  SiPostgresql,
  SiAngular,
  SiOpenjdk,
  SiSpring,
  SiVuedotjs,
  SiNestjs,
  SiPrisma,
  SiJsonwebtokens,
  SiTypescript,
  SiRabbitmq,
  SiHtml5,
  SiCss3,
  SiEspressif,
  SiDiscord,
  SiOpenai,
  SiGodotengine,
  SiGamemaker,
} from "react-icons/si";
export const techConfig = {
  React: {
    name: "React",
    icon: SiReact,
  },

  ReactNative: {
    name: "React Native",
    icon: SiReact,
  },

  NodeJs: {
    name: "Node.js",
    icon: SiNodedotjs,
  },

  MongoDB: {
    name: "MongoDB",
    icon: SiMongodb,
  },

  Express: {
    name: "Express",
    icon: SiExpress,
  },

  Figma: {
    name: "Figma",
    icon: SiFigma,
  },

  MySql: {
    name: "MySQL",
    icon: SiMysql,
  },

  PostgreSQL: {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },

  Angular: {
    name: "Angular",
    icon: SiAngular,
  },

  Java: {
    name: "Java",
    icon: SiOpenjdk,
  },

  Spring: {
    name: "Spring",
    icon: SiSpring,
  },

  VueJs: {
    name: "Vue.js",
    icon: SiVuedotjs,
  },

  NestJs: {
    name: "Nest.js",
    icon: SiNestjs,
  },

  Prisma: {
    name: "Prisma",
    icon: SiPrisma,
  },

  JWT: {
    name: "JWT",
    icon: SiJsonwebtokens,
  },

  TypeScript: {
    name: "TypeScript",
    icon: SiTypescript,
  },

  RabbitMQ: {
    name: "RabbitMQ",
    icon: SiRabbitmq,
  },

  HTML5: {
    name: "HTML5",
    icon: SiHtml5,
  },

  CSS3: {
    name: "CSS3",
    icon: SiCss3,
  },

  CircuitPython: {
    name: "CircuitPython",
  },

  Esp32: {
    name: "ESP32",
    icon: SiEspressif,
  },

  DiscordJs: {
    name: "Discord.js",
    icon: SiDiscord,
  },

  OpenAI: {
    name: "OpenAI",
    icon: SiOpenai,
  },

  Gamemaker: {
    name: "GameMaker",
    icon: SiGamemaker,
  },

  Gdscript: {
    name: "GDScript",
    icon: SiGodotengine,
  },
};

export const projects = [
  {
    id: 11,
    title: "Vesta",
    description:
      "Um sistema inteligente de detecção de quedas para idosos, desenvolvido com o objetivo de promover segurança e bem-estar.",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.ReactNative,
      techConfig.Esp32,
      techConfig.CircuitPython,
      techConfig.NodeJs,
      techConfig.MongoDB,
      techConfig.Express,
      techConfig.Figma,
    ],
    thumbnail: "logo_vest",
    youtube: "https://youtu.be",
  },
  {
    id: 10,
    title: "Fitway",
    description:
      "Aplicativo mobile com foco no aprendizado de exercícios físicos.",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.ReactNative,
      techConfig.NodeJs,
      techConfig.MongoDB,
      techConfig.MySql,
      techConfig.Express,
      techConfig.Figma,
    ],
    thumbnail: "logo_fitw",
  },
  {
    id: 7,
    title: "ScrumFlow",
    description:
      "Sistema de gerenciamento de projetos inspirado no Trello, com metodologia Scrum.",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.Angular,
      techConfig.Java,
      techConfig.Spring,
      techConfig.NodeJs,
      techConfig.RabbitMQ,
      techConfig.PostgreSQL,
      techConfig.MongoDB,
    ],
    thumbnail: "logo_scfl",
  },
  {
    id: 9,
    title: "LabWind",
    description:
      "Plataforma de visualização de dados meteorológicos em parceria com o laboratório LabWind/UNIFEI.",
    repoUrl: "https://github.com",
    deployUrl: "https://vercel.app",
    technologies: [
      techConfig.React,
      techConfig.NodeJs,
      techConfig.MongoDB,
      techConfig.MySql,
      techConfig.Express,
      techConfig.Figma,
    ],
    thumbnail: "logo_labw",
    youtube: "https://youtu.be",
  },
  {
    id: 1,
    title: "Vital-U",
    description:
      "Uma aplicação completa para gestão de calorias, desenvolvida com foco na saúde e bem-estar.",
    deployUrl: "https://vercel.app",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.React,
      techConfig.NodeJs,
      techConfig.Express,
      techConfig.JWT,
      techConfig.PostgreSQL,
      techConfig.Figma,
    ],
    thumbnail: "logo_vita",
  },
  {
    id: 2,
    title: "Merlin's Book",
    description:
      "Uma aplicação completa para avaliação de livros, desenvolvida com foco nos leitores.",
    deployUrl: "https://vercel.app",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.VueJs,
      techConfig.NodeJs,
      techConfig.NestJs,
      techConfig.Prisma,
      techConfig.JWT,
      techConfig.MySql,
    ],
    thumbnail: "logo_merl",
  },
  {
    id: 3,
    title: "Corn Theater",
    description:
      "Plataforma para busca de filmes e interação. Permite pesquisar títulos, acessar informações detalhadas.",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.React,
      techConfig.NodeJs,
      techConfig.JWT,
      techConfig.PostgreSQL,
    ],
    thumbnail: "logo_corn",
  },
  {
    id: 8,
    title: "Steel Brain",
    description:
      "Bot do Discord integrado à IA para geração de imagens e textos, utilizando APIs de inteligência artificial.",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.NodeJs,
      techConfig.DiscordJs,
      techConfig.OpenAI,
      techConfig.TypeScript,
    ],
    thumbnail: "logo_stbr",
  },
  {
    id: 4,
    title: "Star Lazy",
    description:
      "Jogo interativo com temática espacial. O jogador explora cenários, enfrenta desafios e coleta powerups.",
    repoUrl: "https://github.com",
    technologies: [techConfig.Gamemaker, techConfig.Gdscript],
    thumbnail: "logo_star",
  },
  {
    id: 5,
    title: "HardStop",
    description:
      "Ambiente de aprendizagem interativo e virtual desenvolvido para ensinar os conceitos e práticas do Scrum.",
    deployUrl: "https://onrender.com",
    repoUrl: "https://github.com",
    technologies: [
      techConfig.NodeJs,
      techConfig.HTML5,
      techConfig.CSS3,
      techConfig.PostgreSQL,
      techConfig.Express,
      techConfig.Figma,
    ],
    thumbnail: "logo_hast",
  },
];
