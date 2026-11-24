
import {
  UserRound,
  Code2,
  FolderCode,
  GraduationCap,
  GitBranch,
  Briefcase,
} from "lucide-react";

const highlights = [
  {
    label: "Sobre",
    icon: UserRound,
    href: "#sobre",
  },
  {
    label: "Stack",
    icon: Code2,
    href: "#tecnologias",
  },
  {
    label: "Projetos",
    icon: FolderCode,
    href: "#projetos",
  },
  {
    label: "Formação",
    icon: GraduationCap,
    href: "#formacao",
  },
  {
    label: "GitHub",
    icon: GitBranch,
    href: "#github",
  },
  {
    label: "Carreira",
    icon: Briefcase,
    href: "#experiencia",
  },
];

export default function ProfileHighlights() {
  return (
    <div className="flex justify-start gap-6 overflow-x-auto px-2 py-8 md:justify-center md:gap-8">
      {highlights.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="highlight-item group flex shrink-0 flex-col items-center gap-3"
        >
          <div className="highlight-ring">
            <div className="highlight-content">
              <item.icon size={28} />
            </div>
          </div>

          <span className="text-sm text-slate-300 transition group-hover:text-cyan-400">
            {item.label}
          </span>
        </a>
      ))}
    </div>
  );
}
