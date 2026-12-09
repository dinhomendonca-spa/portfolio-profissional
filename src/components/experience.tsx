
import {
  Code2,
  Landmark,
  ChartNoAxesCombined,
  Briefcase,
} from "lucide-react";

const experiences = [
  {
    role: "Desenvolvedor Full Stack",
    company: "Projetos autorais",
    period: "Desenvolvimento independente",
    icon: Code2,
    description:
      "Desenvolvimento de aplicações web e plataformas SaaS, abrangendo arquitetura de software, interfaces responsivas, APIs REST, bancos de dados relacionais, integrações e automação. Experiência prática em segurança de aplicações, testes automatizados, testes de integração, controle de concorrência, idempotência financeira, auditoria de dependências, documentação técnica e integração contínua. Desenvolvimento e validação dos projetos Lojas AI, Atende AI e ConnectAI, com demonstrações públicas e evidências técnicas versionadas no GitHub.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "SQL",
      "Row Level Security",
      "Autenticação",
      "Webhooks",
      "HMAC",
      "Rate Limiting",
      "Idempotência",
      "Transações SQL",
      "Migrations",
      "Testes unitários",
      "Testes de integração",
      "Testes funcionais",
      "Testes de concorrência",
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Vercel",
      "ESLint",
      "npm audit",
      "Lighthouse",
      "WebRTC",
      "Socket.IO",
      "FFmpeg.wasm",
      "Inteligência Artificial",
    ],
  },
  {
    role: "Servidor Público Municipal",
    company: "Prefeitura de Iguaba Grande",
    period: "2022 — Atual",
    icon: Landmark,
    description:
      "Atuação no serviço público, desenvolvendo competências em organização de informações, resolução de problemas, comunicação, responsabilidade profissional e trabalho em equipe.",
    skills: [
      "Resolução de problemas",
      "Organização",
      "Trabalho em equipe",
      "Gestão de informações",
    ],
  },
  {
    role: "Analista de Vendas",
    company: "Ambev / Marbela",
    period: "Experiência anterior",
    icon: ChartNoAxesCombined,
    description:
      "Análise de informações comerciais, elaboração de relatórios, acompanhamento de indicadores, previsões de vendas e suporte às operações comerciais.",
    skills: [
      "Excel",
      "Análise de dados",
      "Indicadores",
      "Relatórios",
      "Suporte comercial",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
    >
      <p className="mb-3 font-mono text-sm tracking-widest text-cyan-400">
        06 / TRAJETÓRIA PROFISSIONAL
      </p>

      <div className="mb-10 flex items-center gap-4">
        <Briefcase
          size={32}
          className="text-cyan-400"
        />

        <h2 className="text-3xl font-bold md:text-4xl">
          Experiência profissional
        </h2>
      </div>

      <div className="experience-timeline">
        {experiences.map((experience) => (
          <div
            key={experience.role}
            className="experience-item"
          >
            <div className="experience-icon">
              <experience.icon size={24} />
            </div>

            <article className="experience-card">
              <span className="font-mono text-xs tracking-wider text-cyan-400">
                {experience.period}
              </span>

              <h3 className="mt-3 text-2xl font-bold text-white">
                {experience.role}
              </h3>

              <p className="mt-2 font-medium text-cyan-300">
                {experience.company}
              </p>

              <p className="mt-5 leading-relaxed text-slate-400">
                {experience.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-cyan-400/15 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

