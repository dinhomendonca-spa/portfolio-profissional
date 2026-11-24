import Image from "next/image";
import GithubProjects from "@/components/github-projects";
import ProfileHighlights from "@/components/profile-highlights";
import GithubStats from "@/components/github-stats";
import Experience from "@/components/experience";
import Contact from "@/components/contact";
import ProjectGallery from "@/components/project-gallery";
import {
  ArrowUpRight,
  Download,
  Code2,
  Database,
  Bot,
  Globe,
  Terminal,
  MapPin,
  Briefcase,
  Mail,
  GitBranch as Github,
} from "lucide-react";

const technologies = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "Git",
  "REST APIs",
];

const projects = [
  {
    name: "Lojas AI",
    description:
      "Plataforma SaaS para criação de lojas virtuais, gerenciamento de produtos, pedidos e pagamentos.",
    icon: Globe,
    technologies: ["Next.js", "Supabase", "TypeScript"],
    link: "https://github.com/dinhomendonca-spa/cardapio-ai",
  },
  {
    name: "Atende AI",
    description:
      "Sistema de automação de atendimento pelo WhatsApp com integração de inteligência artificial.",
    icon: Bot,
    technologies: ["Next.js", "Node.js", "WhatsApp API"],
    link: "https://github.com/dinhomendonca-spa/atende-ai",
  },
  {
    name: "ConnectAI",
    description:
      "Aplicação web com autenticação e integração de serviços digitais.",
    icon: Database,
    technologies: ["React", "Supabase", "TypeScript"],
    link: "https://github.com/dinhomendonca-spa",
  },
];


export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080c14]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 font-bold">
            <Terminal className="text-cyan-400" />
            JM<span className="text-cyan-400">.DEV</span>
          </a>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#sobre" className="hover:text-cyan-400">
              Sobre
            </a>
            <a href="#tecnologias" className="hover:text-cyan-400">
              Tecnologias
            </a>
            <a href="#projetos" className="hover:text-cyan-400">
              Projetos
            </a>
            <a href="#formacao" className="hover:text-cyan-400">
              Formação
            </a>
            <a href="#github" className="hover:text-cyan-400">
              GitHub
            </a>
          </div>

          <a
            href="https://github.com/dinhomendonca-spa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-cyan-400"
          >
            <Github size={22} />
          </a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 md:pb-20 md:pt-24">
        <div className="rounded-3xl border border-cyan-400/15 bg-slate-950/40 p-6 backdrop-blur-xl md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="mx-auto shrink-0 md:mx-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.18)] md:h-44 md:w-44">
                <Image
                  src="/profile.jpg"
                  alt="Foto de Jadson Mendonça"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
                      Jadson Freire{" "}
                      <span className="text-cyan-400">de Mendonça</span>
                    </h1>

                    <p className="mt-2 text-base text-slate-300 md:text-lg">
                      Desenvolvedor Full Stack | Analista de Sistemas
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://github.com/dinhomendonca-spa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400 hover:bg-cyan-400/10"
                    >
                      <Github size={16} />
                      GitHub
                    </a>

                    <a
                      href="/cv-jadson-mendonca.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      <Download size={16} />
                      Currículo
                    </a>
                  </div>
                </div>

              <GithubStats />

                <div className="space-y-3">
                  <p className="max-w-3xl leading-relaxed text-slate-300">
                    Desenvolvo aplicações web, soluções SaaS, automações e
                    integrações com inteligência artificial, transformando
                    necessidades reais em software funcional e escalável.
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <Briefcase size={16} className="text-cyan-400" />
                      Open to Work
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <MapPin size={16} className="text-cyan-400" />
                      São Pedro da Aldeia - RJ
                    </span>

                    <span className="inline-flex items-center gap-2">
                      <Mail size={16} className="text-cyan-400" />
                      contato profissional
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#projetos"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Ver projetos
                    <ArrowUpRight size={18} />
                  </a>

                  <a
                    href="#github"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-slate-100 transition hover:border-cyan-400 hover:bg-white/5"
                  >
                    Repositórios
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
                  <div className="mx-auto max-w-6xl px-6">
  <ProfileHighlights />
</div>
      <section
        id="sobre"
        className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
      >
        <p className="mb-3 font-mono text-sm text-cyan-400">
          01 / SOBRE MIM
        </p>

        <h2 className="mb-8 text-4xl font-bold">
          Tecnologia orientada a soluções.
        </h2>

        <p className="max-w-3xl leading-loose text-slate-400">
          Bacharel em Sistemas de Informação e estudante de Desenvolvimento de
          Sistemas pelo SENAI. Tenho experiência no desenvolvimento de
          aplicações web, integração de APIs, bancos de dados e automação de
          processos. Busco oportunidades para aplicar meus conhecimentos em
          projetos de tecnologia, desenvolvimento de software e suporte técnico.
        </p>
      </section>

      <section
        id="tecnologias"
        className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
      >
        <p className="mb-3 font-mono text-sm text-cyan-400">
          02 / STACK TECNOLÓGICA
        </p>

        <h2 className="mb-10 text-4xl font-bold">
          Tecnologias e ferramentas
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {technologies.map((technology) => (
            <div
              key={technology}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-cyan-400/50"
            >
              <Code2 size={18} className="text-cyan-400" />
              <span className="text-sm">{technology}</span>
            </div>
          ))}
        </div>
      </section>

      <ProjectGallery />

      <section
        id="formacao"
        className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
      >
        <p className="mb-3 font-mono text-sm text-cyan-400">
          04 / FORMAÇÃO ACADÊMICA
        </p>

        <h2 className="mb-10 text-4xl font-bold">
          Formação profissional
        </h2>

        <div className="space-y-5">
          <div className="rounded-xl border border-white/10 p-6">
            <span className="text-sm text-cyan-400">Concluído em 2019</span>
            <h3 className="mt-2 text-xl font-bold">
              Bacharelado em Sistemas de Informação
            </h3>
            <p className="mt-2 text-slate-400">Universidade Estácio de Sá</p>
          </div>

          <div className="rounded-xl border border-white/10 p-6">
            <span className="text-sm text-cyan-400">Em andamento</span>
            <h3 className="mt-2 text-xl font-bold">
              Técnico em Desenvolvimento de Sistemas
            </h3>
            <p className="mt-2 text-slate-400">SENAI</p>
          </div>
        </div>
      </section>

      <GithubProjects />

<Experience />
<Contact />

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5">
          <p className="text-sm text-slate-500">
            © 2026 Jadson Mendonça. Desenvolvido com
            Next.js.
          </p>

          <a
            href="https://github.com/dinhomendonca-spa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400"
          >
            <Github size={24} />
          </a>
        </div>
      </footer>
    </main>
  );
}