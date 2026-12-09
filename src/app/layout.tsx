import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

import AnimatedBackground from "@/components/animated-background";
import ScrollAnimation from "@/components/scroll-animation";
import AiAssistant from "@/components/ai-assistant";

import "./globals.css";



const title =
  "Jadson Mendonça | Desenvolvedor Full Stack Júnior | IA, Next.js, TypeScript, Python | Remoto";

const description =
  "Desenvolvedor Full Stack Júnior com IA, bacharel em Sistemas de Informação. Projetos autorais com React, Next.js, TypeScript, Python, Ollama, PostgreSQL, Supabase, testes automatizados e integração contínua. Disponível para oportunidades remotas.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title,

  description,

  applicationName: "JM.DEV",

  authors: [
    {
      name: "Jadson Freire de Mendonça",
    },
  ],

  creator: "Jadson Freire de Mendonça",

  keywords: [
    "Jadson Mendonça",
    "Jadson Freire de Mendonça",
    "Desenvolvedor Full Stack",
    "Desenvolvedor Front-end",
    "Full Stack Developer",
    "Frontend Developer",
    "Software Developer",
    "Analista de Sistemas",
    "Desenvolvedor React",
    "Desenvolvedor Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "Docker",
    "GitHub Actions",
    "Testes automatizados",
    "Integração contínua",
    "Segurança de aplicações",
    "SaaS",
    "Automação",
    "Inteligência Artificial",
    "Desenvolvedor Remoto",
    "Desenvolvedor Júnior",
    "Desenvolvedor com IA Júnior",
    "Desenvolvedor de IA Júnior",
    "IA Generativa",
    "Ollama",
    "LLM",
    "Agentes de IA",
    "Portfólio de Desenvolvimento",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "JM.DEV",
    locale: "pt_BR",
    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jadson Mendonça - Desenvolvedor Full Stack Júnior com IA",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <AnimatedBackground />

        {children}

        <ScrollAnimation />

        <AiAssistant />
      </body>
    </html>
  );
}
