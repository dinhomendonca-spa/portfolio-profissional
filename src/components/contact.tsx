
import {
  Mail,
  GitBranch,
  Download,
  ArrowUpRight,
  Globe,
  Briefcase,
  Network,
} from "lucide-react";

import { profile } from "@/lib/profile";

export default function Contact() {
  const links = [
    {
      title: "LinkedIn",
      description: "Conexão profissional",
      href: profile.linkedin,
      icon: Network,
    },
    {
      title: "GitHub",
      description: "Código e projetos",
      href: profile.github,
      icon: GitBranch,
    },
    {
      title: "E-mail",
      description: "Contato direto",
      href: profile.email ? `mailto:${profile.email}` : "",
      icon: Mail,
    },
    {
      title: "Currículo",
      description: "Download em PDF",
      href: profile.resume,
      icon: Download,
    },
  ].filter((link) => link.href);

  return (
    <section
      id="contato"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
    >
      <p className="mb-3 font-mono text-sm tracking-widest text-cyan-400">
        07 / CONTATO PROFISSIONAL
      </p>

      <div className="contact-panel">
        {profile.available && (
          <div className="mb-6 flex items-center gap-3">
            <span className="online-indicator" />

            <span className="font-mono text-xs tracking-wider text-green-400">
              DISPONÍVEL PARA OPORTUNIDADES
            </span>
          </div>
        )}

        <h2 className="text-4xl font-bold md:text-5xl">
          Vamos trabalhar juntos?
        </h2>

        <p className="mt-5 max-w-2xl leading-relaxed text-slate-400">
          Busco oportunidades em desenvolvimento Full Stack,
          Front-end e tecnologia, contribuindo para a criação
          de soluções digitais eficientes e inovadoras.
        </p>

        <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-300">
          <span className="flex items-center gap-2">
            <Briefcase size={17} className="text-cyan-400" />
            Full Stack / Front-end
          </span>

          <span className="flex items-center gap-2">
            <Globe size={17} className="text-cyan-400" />
            Trabalho remoto
          </span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target={
                link.href.startsWith("mailto:")
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              download={
                link.title === "Currículo"
                  ? true
                  : undefined
              }
              className="contact-link group"
            >
              <div className="mb-6 flex items-center justify-between">
                <link.icon
                  size={28}
                  className="text-cyan-400"
                />

                <ArrowUpRight
                  size={18}
                  className="text-slate-400 group-hover:text-cyan-400"
                />
              </div>

              <h3 className="text-lg font-bold">
                {link.title}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {link.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
