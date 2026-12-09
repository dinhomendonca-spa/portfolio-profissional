
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Globe,
  Code2,
  CheckCircle2,
  Maximize2,
  X,
  Pause,
  Play,
} from "lucide-react";

import {
  projects,
  type Project,
  type ProjectImage,
} from "@/lib/projects";

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] =
    useState<ProjectImage | null>(null);

  const [failedImages, setFailedImages] =
    useState<string[]>([]);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const count = project.images.length;
  const current = project.images[index];

  function previous() {
    if (count > 0) {
      setIndex((value) =>
        (value - 1 + count) % count
      );
    }
  }

  function next() {
    if (count > 0) {
      setIndex((value) =>
        (value + 1) % count
      );
    }
  }

  function imageFailed(src: string) {
    setFailedImages((previous) =>
      previous.includes(src)
        ? previous
        : [...previous, src]
    );
  }

  useEffect(() => {
    if (
      count < 2 ||
      !playing ||
      hovered ||
      zoom ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((value) =>
        (value + 1) % count
      );
    }, 4500);

    return () =>
      window.clearInterval(timer);
  }, [count, playing, hovered, zoom]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (zoom && !dialog.open) {
      dialog.showModal();
    }

    if (!zoom && dialog.open) {
      dialog.close();
    }
  }, [zoom]);

  return (
    <article
      className={`portfolio-project ${
        project.mobile
          ? "portfolio-project-featured"
          : ""
      }`}
    >
      <div
        className="portfolio-visual"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setHovered(false);
          }
        }}
      >
        <div className="portfolio-grid" />

        {current &&
        !failedImages.includes(current.src) ? (
          <>
            <div
              className={
                project.mobile
                  ? "portfolio-phone"
                  : "portfolio-desktop"
              }
            >
              {project.mobile && (
                <div className="portfolio-notch" />
              )}

              <button
                type="button"
                className="portfolio-screen"
                onClick={() => setZoom(current)}
                aria-label="Ampliar imagem"
              >
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 500px"
                  className="object-contain portfolio-slide"
                  onError={() =>
                    imageFailed(current.src)
                  }
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setZoom(current)}
              className="portfolio-expand"
              aria-label="Ampliar imagem"
            >
              <Maximize2 size={18} />
            </button>
          </>
        ) : (
          <div className="portfolio-placeholder">
            <Code2 size={64} />

            <span>{project.name}</span>

            <small>
              {count > 0
                ? "Imagem indisponível"
                : "Capturas em breve"}
            </small>
          </div>
        )}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              className="portfolio-arrow portfolio-left"
              aria-label="Imagem anterior"
            >
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              onClick={next}
              className="portfolio-arrow portfolio-right"
              aria-label="Próxima imagem"
            >
              <ArrowRight size={20} />
            </button>

            <div className="portfolio-counter">
              {index + 1} / {count}
            </div>

            <button
              type="button"
              className="portfolio-play"
              onClick={() =>
                setPlaying(!playing)
              }
              aria-label={
                playing
                  ? "Pausar carrossel"
                  : "Reproduzir carrossel"
              }
            >
              {playing ? (
                <Pause size={16} />
              ) : (
                <Play size={16} />
              )}
            </button>

            <div className="portfolio-thumbnails">
              {project.images.map(
                (image, position) => (
                  <button
                    type="button"
                    key={image.src}
                    onClick={() =>
                      setIndex(position)
                    }
                    aria-label={`Imagem ${position + 1}`}
                    aria-pressed={
                      position === index
                    }
                    className={`portfolio-thumbnail ${
                      position === index
                        ? "active"
                        : ""
                    }`}
                  >
                    {!failedImages.includes(
                      image.src
                    ) && (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="48px"
                        className="object-cover"
                        onError={() =>
                          imageFailed(image.src)
                        }
                      />
                    )}
                  </button>
                )
              )}
            </div>
          </>
        )}
      </div>

      <div className="portfolio-description">
        <p className="mb-3 font-mono text-xs tracking-widest text-cyan-400">
          {project.category}
        </p>

        <h3 className="text-3xl font-bold">
          {project.name}
        </h3>

        <p className="mt-5 leading-relaxed text-slate-400">
          {project.description}
        </p>

        {project.quality && (
          <div className="my-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.025] p-4 sm:p-5">
            <p className="mb-4 font-mono text-xs font-semibold tracking-wider text-cyan-400">
              QUALIDADE E ENGENHARIA DE SOFTWARE
            </p>

            <div className="grid grid-cols-2 gap-3">
              {project.quality.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="min-w-0 rounded-xl border border-white/10 bg-slate-950/40 p-3 sm:p-4"
                >
                  <p className="text-2xl font-bold text-cyan-400">
                    {metric.value}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 size={18} />
              Pipeline de CI validado
            </div>

            <a
              href={project.quality.ciUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 px-4 py-3 text-sm text-cyan-300 transition hover:bg-cyan-400/10"
            >
              <GitBranch size={16} />
              Ver evidência dos testes
              <ArrowUpRight size={16} />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {project.quality.note}
            </p>
          </div>
        )}

        <div className="my-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-cyan-400/15 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mb-5 cursor-pointer text-sm text-cyan-400 hover:text-white"
        >
          {expanded
            ? "− Ocultar funcionalidades"
            : "+ Ver funcionalidades"}
        </button>

        {expanded && (
          <div className="mb-6 space-y-3">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-sm text-slate-300"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-cyan-400"
                />

                {feature}
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              <Globe size={18} />

              {(project.id === "atende-ai" || project.id === "connect-ai") ? "Ver demonstração" : "Acessar sistema"}

              <ArrowUpRight size={16} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm hover:border-cyan-400"
            >
              <GitBranch size={18} />
              Código-fonte
            </a>
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="portfolio-lightbox"
        onClose={() => setZoom(null)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            setZoom(null);
          }
        }}
        aria-label={`Imagens de ${project.name}`}
      >
        {zoom && (
          <>
            <button
              type="button"
              onClick={() => setZoom(null)}
              className="portfolio-lightbox-close"
              aria-label="Fechar imagem"
            >
              <X size={24} />
            </button>

            <div className="portfolio-lightbox-image">
              <Image
                src={zoom.src}
                alt={zoom.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </>
        )}
      </dialog>
    </article>
  );
}

export default function ProjectGallery() {
  return (
    <section
      id="projetos"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
    >
      <p className="mb-3 font-mono text-sm tracking-widest text-cyan-400">
        03 / PORTFÓLIO
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        Da ideia ao software.
      </h2>

      <p className="mb-12 mt-5 max-w-2xl leading-relaxed text-slate-400">
        Conheça os sistemas e soluções digitais
        que desenvolvi utilizando tecnologias
        modernas.
      </p>

      <div className="portfolio-projects">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

