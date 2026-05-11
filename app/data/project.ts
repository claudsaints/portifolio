export const techConfig = {
  React: { name: 'React', color: '61DAFB', logo: 'react' },
  ReactNative: { name: 'React Native', color: '61DAFB', logo: 'react' },
  NodeJs: { name: 'Node.js', color: '339933', logo: 'nodedotjs' },
  MongoDB: { name: 'MongoDB', color: '47A248', logo: 'mongodb' },
  Express: { name: 'Express', color: '000000', logo: 'express' },
  Figma: { name: 'Figma', color: 'F24E1E', logo: 'figma' },
  MySql: { name: 'MySQL', color: '4479A1', logo: 'mysql' },
  PostgreSQL: { name: 'PostgreSQL', color: '4169E1', logo: 'postgresql' },
  Angular: { name: 'Angular', color: 'DD0031', logo: 'angular' },
  Java: { name: 'Java', color: '007396', logo: 'openjdk' },
  Spring: { name: 'Spring', color: '6DB33F', logo: 'spring' },
  VueJs: { name: 'Vue.js', color: '4FC08D', logo: 'vuedotjs' },
  NestJs: { name: 'Nest.js', color: 'E0234E', logo: 'nestjs' },
  Prisma: { name: 'Prisma', color: '2D3748', logo: 'prisma' },
  JWT: { name: 'JWT', color: '000000', logo: 'jsonwebtokens' },
  TypeScript: { name: 'TypeScript', color: '3178C6', logo: 'typescript' },
  RabbitMQ: { name: 'RabbitMQ', color: 'FF6600', logo: 'rabbitmq' },
  HTML5: { name: 'HTML5', color: 'E34F26', logo: 'html5' },
  CSS3: { name: 'CSS3', color: '1572B6', logo: 'css3' },
  CircuitPython: { name: 'CircuitPython', color: '00979D', logo: 'circuitpython' },
  Esp32: { name: 'ESP32', color: 'E7352C', logo: 'espressif' },
  DiscordJs: { name: 'Discord.js', color: '5865F2', logo: 'discord' },
  OpenAI: { name: 'OpenAI', color: '412991', logo: 'openai' },
  Gamemaker: { name: 'GameMaker', color: '000000', logo: 'gamemaker' },
  Gdscript: { name: 'GDScript', color: '478CBF', logo: 'godotengine' }, 
};


export const projects = [
  {
    id: 11,
    title: 'Vesta',
    description: 'Um sistema inteligente de detecção de quedas para idosos, desenvolvido com o objetivo de promover segurança e bem-estar.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.ReactNative, techConfig.Esp32, techConfig.CircuitPython,  techConfig.NodeJs, techConfig.MongoDB, techConfig.Express, techConfig.Figma],
    thumbnail: 'logo_vest',
    youtube: "https://youtu.be"
  },
  {
    id: 10,
    title: 'Fitway',
    description: 'Aplicativo mobile com foco no aprendizado de exercícios físicos.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.ReactNative, techConfig.NodeJs, techConfig.MongoDB, techConfig.MySql, techConfig.Express, techConfig.Figma],
    thumbnail: 'logo_fitw',
  },
  {
    id: 7,
    title: 'ScrumFlow',
    description: 'Sistema de gerenciamento de projetos inspirado no Trello, com metodologia Scrum.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.Angular, techConfig.Java, techConfig.Spring, techConfig.NodeJs, techConfig.RabbitMQ, techConfig.PostgreSQL, techConfig.MongoDB],
    thumbnail: 'logo_scfl'
  },
  {
    id: 9,
    title: 'LabWind',
    description: 'Plataforma de visualização de dados meteorológicos em parceria com o laboratório LabWind/UNIFEI.',
    repoUrl: 'https://github.com',
    deployUrl: 'https://vercel.app',
    technologies: [techConfig.React, techConfig.NodeJs, techConfig.MongoDB, techConfig.MySql, techConfig.Express, techConfig.Figma],
    thumbnail: 'logo_labw',
    youtube: "https://youtu.be"
  },
  { 
    id: 1,
    title: 'Vital-U',
    description: "Uma aplicação completa para gestão de calorias, desenvolvida com foco na saúde e bem-estar.",
    deployUrl: 'https://vercel.app',
    repoUrl: 'https://github.com',
    technologies: [techConfig.React, techConfig.NodeJs, techConfig.Express, techConfig.JWT, techConfig.PostgreSQL, techConfig.Figma],
    thumbnail:'logo_vita'
  },
  {
    id: 2,
    title: "Merlin's Book",
    description: "Uma aplicação completa para avaliação de livros, desenvolvida com foco nos leitores.",
    deployUrl: "https://vercel.app",
    repoUrl: 'https://github.com',
    technologies: [techConfig.VueJs, techConfig.NodeJs, techConfig.NestJs, techConfig.Prisma, techConfig.JWT, techConfig.MySql],
    thumbnail:'logo_merl'
  },
  {
    id: 3,
    title: 'Corn Theater',
    description: 'Plataforma para busca de filmes e interação. Permite pesquisar títulos, acessar informações detalhadas.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.React, techConfig.NodeJs, techConfig.JWT, techConfig.PostgreSQL],
    thumbnail: 'logo_corn'
  },
  {
    id: 8,
    title: 'Steel Brain',
    description: 'Bot do Discord integrado à IA para geração de imagens e textos, utilizando APIs de inteligência artificial.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.NodeJs, techConfig.DiscordJs, techConfig.OpenAI, techConfig.TypeScript],
    thumbnail: 'logo_stbr' 
  },
  {
    id: 4,
    title: 'Star Lazy',
    description: 'Jogo interativo com temática espacial. O jogador explora cenários, enfrenta desafios e coleta powerups.',
    repoUrl: 'https://github.com',
    technologies: [techConfig.Gamemaker, techConfig.Gdscript],
    thumbnail: 'logo_star'
  },
  {
    id: 5,
    title: 'HardStop',
    description: "Ambiente de aprendizagem interativo e virtual desenvolvido para ensinar os conceitos e práticas do Scrum.",
    deployUrl: 'https://onrender.com',
    repoUrl: 'https://github.com',
    technologies: [techConfig.NodeJs, techConfig.HTML5, techConfig.CSS3, techConfig.PostgreSQL, techConfig.Express, techConfig.Figma],
    thumbnail: 'logo_hast'
  },
];