
import { getGithubStats } from "@/lib/github";

import {
  FolderGit2,
  Star,
  Users,
  Code2,
} from "lucide-react";

export default async function GithubStats() {
  const stats = await getGithubStats();

  const items = [
    {
      label: "Repositórios",
      value: stats.repositories,
      icon: FolderGit2,
    },
    {
      label: "Estrelas",
      value: stats.stars,
      icon: Star,
    },
    {
      label: "Seguidores",
      value: stats.followers,
      icon: Users,
    },
    {
      label: "Linguagens",
      value: stats.languages,
      icon: Code2,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="github-stat flex flex-col items-center gap-2 rounded-xl p-3 text-center"
        >
          <item.icon
            size={20}
            className="text-cyan-400"
          />

          <span className="text-2xl font-bold text-white">
            {item.value ?? "—"}
          </span>

          <span className="text-xs text-slate-400">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
