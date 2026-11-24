
import { getRepositories } from "@/lib/github";


import {
  GitBranch as Github,
  Star,
  GitFork,
  ArrowUpRight,
  FolderGit2,
} from "lucide-react";

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
};

export default async function GithubProjects() {
  const repositories = await getRepositories();

  return (
    <section
      id="github"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
    >
      <p className="mb-3 font-mono text-sm text-cyan-400">
        05 / GITHUB
      </p>

      <h2 className="mb-4 text-4xl font-bold">
        Meus repositórios
      </h2>

      <p className="mb-10 text-slate-400">
        Projetos e experimentos sincronizados diretamente
        com meu perfil no GitHub.
      </p>

      {repositories.length === 0 ? (
        <p className="text-slate-400">
          Repositórios indisponíveis no momento.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <div className="mb-5 flex items-center justify-between">
                <FolderGit2
                  size={28}
                  className="text-cyan-400"
                />

                <ArrowUpRight
                  size={20}
                  className="text-slate-500 group-hover:text-cyan-400"
                />
              </div>

              <h3 className="mb-3 break-words text-xl font-bold">
                {repo.name}
              </h3>

              <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400">
                {repo.description ||
                  "Projeto de desenvolvimento de software."}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                {repo.language && (
                  <span className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor:
                          languageColors[repo.language] ||
                          "#94a3b8",
                      }}
                    />
                    {repo.language}
                  </span>
                )}

                <span className="flex items-center gap-1">
                  <Star size={14} />
                  {repo.stargazers_count}
                </span>

                <span className="flex items-center gap-1">
                  <GitFork size={14} />
                  {repo.forks_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}

      <a
        href="https://github.com/dinhomendonca-spa"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-3 transition hover:border-cyan-400 hover:text-cyan-400"
      >
        <Github size={20} />
        Acessar meu GitHub
        <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
