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
    category: "Full Stack | CRM | Inteligência Artificial",

    description:
      "CRM inteligente para automação de atendimento comercial, gerenciamento de leads e integração com WhatsApp. A versão de desenvolvimento incorpora autenticação administrativa, segurança de webhooks, inteligência artificial local, transcrição de áudio e testes automatizados.",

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
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "Python",
      "Ollama",
      "Faster Whisper",
      "WhatsApp Cloud API",
      "REST API",
      "Docker",
      "GitHub Actions",
    ],

    features: [
      "CRM e gerenciamento de leads",
      "Funil comercial",
      "Histórico de conversas",
      "Autenticação com Supabase Auth",
      "Autorização administrativa no servidor",
      "Validação HMAC-SHA256 de webhooks",
      "Autenticação entre serviços internos",
      "Row Level Security (RLS)",
      "Integridade referencial PostgreSQL",
      "Índices únicos contra duplicidades",
      "Inteligência artificial local com Ollama",
      "Transcrição de áudio com Faster Whisper",
      "Integração com WhatsApp Cloud API",
      "Monitoramento por Server-Sent Events",
      "Testes unitários e SQL",
      "Integração contínua com GitHub Actions",
      "Demonstração pública interativa",
    ],

    github:
      "https://github.com/dinhomendonca-spa/atende-ai/tree/fix/atende-quality",

    demo: "https://atende-ai-jadson.vercel.app",

    mobile: false,

    quality: {
      metrics: [
        {
          value: "43",
          label: "Testes versionados",
        },
        {
          value: "70",
          label: "Verificações acumuladas",
        },
        {
          value: "3",
          label: "Migrations SQL validadas",
        },
        {
          value: "32 s",
          label: "Primeira execução do CI",
        },
      ],
      ciUrl:
        "https://github.com/dinhomendonca-spa/atende-ai/actions",
      note:
        "Resultados da revisão técnica: 23 testes unitários, 20 testes SQL e 27 verificações HTTP realizadas localmente. A demonstração pública utiliza dados fictícios e respostas simuladas, sem conexão com serviços reais. As integrações externas e migrations em produção ainda precisam de validação.",
    },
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
    category: "Comunicação e Produção Audiovisual",
    description:
      "Plataforma full stack de comunicação, colaboração e produção audiovisual, com arquitetura WebRTC, sinalização em tempo real, recursos de inteligência artificial e editor de vídeo no navegador. Inclui demonstração pública independente do backend.",
    images: [],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "WebRTC",
      "Supabase",
      "PostgreSQL",
      "FFmpeg.wasm",
      "MediaRecorder",
      "Tailwind CSS",
      "GitHub Actions",
    ],
    features: [
      "Arquitetura de videoconferência WebRTC",
      "Compartilhamento e gravação de tela",
      "Editor audiovisual com exportação MP4",
      "Processamento de mídia no navegador",
      "Transcrição, tradução e relatórios de reuniões",
      "Controle de acesso com Row Level Security",
      "Validação de eventos e rate limiting Socket.IO",
      "Testes automatizados e integração contínua",
    ],
    github: "https://github.com/dinhomendonca-spa/connect-ai/tree/fix/connectai-quality",
    demo: "https://connect-ai-demo.vercel.app/",
    mobile: false,
    quality: {
      metrics: [
        { value: "30", label: "Testes automatizados" },
        { value: "36", label: "Verificações SQL" },
        { value: "0", label: "Vulnerabilidades npm" },
        { value: "6/6", label: "Tabelas com RLS" },
      ],
      ciUrl: "https://github.com/dinhomendonca-spa/connect-ai/actions/runs/48211315224",
      note: "Demonstração pública com captura de tela, gravação e edição local. Chamadas remotas e serviços reais de IA não estão disponíveis na versão demonstrativa.",
    },
  },
];
