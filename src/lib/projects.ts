export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  images: ProjectImage[];
  technologies: string[];
  features: string[];
  github: string;
  demo: string;
  mobile: boolean;
  quality?: {
    metrics: {
      value: string;
      label: string;
    }[];
    ciUrl: string;
    note: string;
  };
}

export const projects: Project[] = [
  {
    id: "lojas-ai",
    name: "Lojas AI",
    category: "SaaS Multi-tenant | E-commerce",
    description:
      "Plataforma Full Stack para criação e gerenciamento de lojas virtuais, com arquitetura multi-tenant, catálogo de produtos, checkout integrado e gestão de pedidos. A versão de desenvolvimento incorpora segurança transacional, controle de concorrência e testes automatizados.",

    images: [
      {
        src: "/projects/lojas-ai/01.png",
        alt: "Interface Lojas AI - Tela 01",
      },
      {
        src: "/projects/lojas-ai/02.png",
        alt: "Interface Lojas AI - Tela 02",
      },
      {
        src: "/projects/lojas-ai/03.png",
        alt: "Interface Lojas AI - Tela 03",
      },
      {
        src: "/projects/lojas-ai/04.png",
        alt: "Interface Lojas AI - Tela 04",
      },
      {
        src: "/projects/lojas-ai/05.png",
        alt: "Interface Lojas AI - Tela 05",
      },
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Asaas",
      "Mercado Pago",
      "Docker",
      "GitHub Actions",
    ],

    features: [
      "Arquitetura multi-tenant",
      "Row Level Security (RLS)",
      "Transações atômicas no PostgreSQL",
      "Idempotência financeira",
      "Controle de concorrência",
      "Validação de assinatura de webhooks",
      "Reconciliação financeira",
      "Testes unitários automatizados",
      "Integração contínua",
      "Painel administrativo",
      "Catálogo de produtos",
      "Carrinho de compras",
      "Checkout integrado",
      "Gerenciamento de pedidos",
      "Integração com WhatsApp",
      "Controle de assinaturas",
      "Design responsivo",
    ],

    github:
      "https://github.com/dinhomendonca-spa/lojas-ai/tree/fix/security-dependencies",

    demo: "https://visiteminhaloja.online",

    mobile: true,

    quality: {
      metrics: [
        {
          value: "116",
          label: "Testes unitários aprovados",
        },
        {
          value: "286",
          label: "Verificações acumuladas",
        },
        {
          value: "0",
          label: "Vulnerabilidades reportadas pelo npm",
        },
        {
          value: "41 s",
          label: "Primeira execução do CI",
        },
      ],
      ciUrl:
        "https://github.com/dinhomendonca-spa/lojas-ai/actions/runs/47577011158",
      note:
        "Resultados registrados na versão de desenvolvimento. As verificações acumuladas incluem testes unitários, SQL, concorrência, HTTP e validações manuais. A demonstração online utiliza uma versão anterior.",
    },
  },

  {
  id: "atende-ai",
  name: "Atende AI",
  category: "Inteligência Artificial | Automação",

  description:
    "Plataforma de atendimento inteligente pelo WhatsApp, com automação de conversas, gerenciamento de leads e configuração de assistentes virtuais.",

  images: [
    {
      src: "/projects/atende-ai/01.png",
      alt: "Interface do sistema Atende AI",
    },
  ],

  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "WhatsApp Cloud API",
    "REST API",
    "Inteligência Artificial",
  ],

  features: [
    "Atendimento automatizado",
    "Gerenciamento de conversas",
    "Qualificação de leads",
    "Integração com WhatsApp",
    "Assistente virtual inteligente",
    "Configuração de personalidade da IA",
    "Monitoramento de mensagens",
    "Histórico de atendimento",
  ],

  github:
    "https://github.com/dinhomendonca-spa/atende-ai",

  demo: "",

  mobile: false,
},

  {
    id: "criador-de-sites",
    name: "Criador de Sites",
    category: "SaaS | Desenvolvimento Web",
    description:
      "Plataforma multisite para criação e personalização de páginas profissionais.",

    images: [],

    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Neon",
    ],

    features: [
      "Editor de conteúdo",
      "Arquitetura multisite",
      "Personalização visual",
      "Otimização SEO",
    ],

    github: "",
    demo: "",
    mobile: false,
  },

  {
    id: "connect-ai",
    name: "ConnectAI",
    category: "Aplicação Web",
    description:
      "Aplicação web com autenticação de usuários e integração de serviços digitais.",

    images: [],

    technologies: [
      "React",
      "TypeScript",
      "Supabase",
    ],

    features: [
      "Autenticação",
      "Banco de dados",
      "Interface responsiva",
    ],

    github: "",
    demo: "",
    mobile: false,
  },
];