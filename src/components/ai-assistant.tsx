
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  X,
  Send,
  MessageCircle,
} from "lucide-react";

interface Message {
  role: "assistant" | "user";
  content: string;
}

const knowledge = [
  {
    keywords: [
      "connectai", "connect ai", "webrtc",
      "videoconferencia", "gravacao", "studio",
    ],
    answer:
      "O ConnectAI é uma plataforma de comunicação e produção audiovisual com Next.js, TypeScript, Node.js, Socket.IO, WebRTC, Supabase e FFmpeg.wasm. Possui 30 testes automatizados aprovados, 36 verificações de privilégios SQL e 6 tabelas com RLS ativo. Sua demonstração pública permite compartilhamento de tela, gravação e edição local de vídeo em connect-ai-demo.vercel.app. Chamadas remotas e serviços reais de IA não estão disponíveis na demonstração.",
  },
  {
    keywords: [
      "idioma", "ingles", "english",
      "b1", "fluencia", "intermediario",
    ],
    answer:
      "Jadson possui inglês intermediário, nível B1, conforme sua autoavaliação pelo Quadro Europeu Comum de Referência para Línguas.",
  },
  {
    keywords: [
      "teste", "testes", "qa", "seguranca",
      "pipeline", "vulnerabilidade", "qualidade",
      "idempotencia", "concorrencia", "hmac",
      "rls", "auditoria",
    ],
    answer:
      "Nos três projetos autorais foram registradas 422 verificações técnicas acumuladas: 286 no Lojas AI, 70 no Atende AI e 66 no ConnectAI. A experiência inclui testes unitários, integração HTTP e Socket.IO, verificações SQL, concorrência, segurança e testes funcionais. Os três projetos possuem execuções aprovadas no GitHub Actions. As últimas auditorias npm não reportaram vulnerabilidades. Os números incluem verificações manuais e não representam cobertura integral ou certificação de segurança.",
  },
  {
    keywords: [
      "formacao", "faculdade", "graduacao",
      "estacio", "bacharel", "estudo",
    ],
    answer:
      "Jadson é bacharel em Sistemas de Informação pela Universidade Estácio de Sá, formado em 2019. Possui inglês intermediário, nível B1.",
  },
  {
    keywords: [
      "tecnologia", "stack", "linguagem",
      "react", "typescript", "programacao",
      "competencia", "habilidade", "python",
    ],
    answer:
      "Sua stack inclui React, Next.js, TypeScript, JavaScript, Tailwind CSS, Node.js, Python, PostgreSQL, Supabase, APIs REST, Socket.IO e WebRTC. Também possui experiência prática em Docker, Git, GitHub Actions, Vercel, segurança de aplicações, testes automatizados, integrações de IA e processamento audiovisual.",
  },
  {
    keywords: [
      "devops", "docker", "github actions",
      "integracao continua", "deploy",
      "vercel", "cloud", "ci/cd",
    ],
    answer:
      "Sua experiência prática em DevOps inclui ambientes isolados com Docker, controle de versão com Git, branches e merges, pipelines GitHub Actions, verificações de TypeScript e ESLint, auditoria npm, testes automatizados e publicação de aplicações na Vercel.",
  },
  {
    keywords: [
      "banco", "database", "postgresql",
      "supabase", "sql", "migrations",
    ],
    answer:
      "Possui experiência prática em bancos de dados relacionais PostgreSQL e Supabase, incluindo modelagem, consultas SQL, migrations, índices, constraints, Row Level Security, controle de privilégios, transações, idempotência e testes de concorrência.",
  },
  {
    keywords: [
      "lojas", "e-commerce", "comercio",
      "checkout", "pagamento",
    ],
    answer:
      "O Lojas AI é uma plataforma SaaS multi-tenant de comércio eletrônico. A versão de desenvolvimento incorpora RLS, idempotência, segurança transacional, controle de concorrência, webhooks e reconciliação financeira. Foram registrados 116 testes unitários e 286 verificações acumuladas. As melhorias estão documentadas no GitHub; a aplicação integral em produção não foi validada.",
  },
  {
    keywords: [
      "atende", "whatsapp", "automacao",
      "inteligencia artificial",
    ],
    answer:
      "O Atende AI é um CRM inteligente desenvolvido com Next.js, TypeScript, PostgreSQL, Supabase, Python e Ollama. Possui proteção criptográfica de webhooks, autenticação administrativa, 43 testes versionados e 70 verificações acumuladas. A demonstração pública utiliza dados fictícios e respostas simuladas em atende-ai-jadson.vercel.app.",
  },
  {
    keywords: [
      "projeto", "portfolio", "sistema",
      "aplicativo",
    ],
    answer:
      "Os principais projetos apresentados neste portfólio são Lojas AI, Atende AI e ConnectAI. Cada projeto reúne descrição técnica, tecnologias, evidências de qualidade e links para consulta.",
  },
  {
    keywords: [
      "remoto", "vaga", "contratacao",
      "disponivel", "oportunidade",
    ],
    answer:
      "Jadson busca oportunidades de trabalho remoto em desenvolvimento Front-end, Full Stack e tecnologia.",
  },
  {
    keywords: [
      "experiencia", "carreira",
      "profissional", "trabalho",
    ],
    answer:
      "Sua trajetória inclui desenvolvimento independente de software, atuação no serviço público municipal e experiência anterior em análise comercial. Nos projetos autorais desenvolveu competências em arquitetura, programação Full Stack, segurança, testes, bancos de dados, integrações e DevOps. Essa experiência técnica é demonstrada por código, documentação e validações disponíveis no portfólio.",
  },
  {
    keywords: [
      "github", "repositorio", "codigo",
    ],
    answer:
      "O GitHub profissional está disponível em github.com/dinhomendonca-spa. Consulte os repositórios e as evidências técnicas diretamente nos projetos deste portfólio.",
  },
  {
    keywords: [
      "contato", "email", "linkedin",
      "curriculo", "telefone",
    ],
    answer:
      "Você pode consultar os canais profissionais e baixar o currículo atualizado em PDF neste portfólio.",
  },
];

const suggestions = [
  "Quais tecnologias utiliza?",
  "Qual é sua experiência profissional?",
  "Como valida a qualidade do código?",
  "Possui experiência com DevOps?",
  "Quais projetos desenvolveu?",
  "Qual é sua experiência com bancos de dados?",
  "O que é o ConnectAI?",
  "Está disponível para trabalho remoto?",
];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getAnswer(question: string) {
  const normalized = normalize(question);

  if (/\bconnect[\s-]*ai\b/.test(normalized)) {
    const project = knowledge.find(
      (item) => item.keywords.includes("connectai")
    );

    if (project) return project.answer;
  }

  // Priorizar perguntas sobre projetos específicos.

  if (/\batende[\s-]*ai\b/.test(normalized)) {
    const projeto = knowledge.find(
      (item) => item.keywords.includes("atende")
    );

    if (projeto) return projeto.answer;
  }

  if (/\blojas[\s-]*ai\b/.test(normalized)) {
    const projeto = knowledge.find(
      (item) => item.keywords.includes("lojas")
    );

    if (projeto) return projeto.answer;
  }


  const matches = knowledge
    .map((item) => ({
      answer: item.answer,
      score: item.keywords.filter((keyword) =>
        normalized.includes(keyword)
      ).length,
    }))
    .sort((a, b) => b.score - a.score);

  if (matches[0]?.score > 0) {
    return matches[0].answer;
  }

  return "Posso responder perguntas sobre formação, tecnologias, projetos, experiência profissional, GitHub e disponibilidade para trabalho remoto. Para outras informações, utilize a seção de contato.";
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const timer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Olá! Sou o JM.AI, assistente profissional deste portfólio. Posso apresentar informações sobre formação, idiomas, tecnologias, projetos, experiência e qualidade de software.",
    },
  ]);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [messages, typing, open]);

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  function sendMessage(value: string) {
    const question = value.trim();

    if (!question || typing) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: question,
      },
    ]);

    setInput("");
    setTyping(true);

    timer.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: getAnswer(question),
        },
      ]);

      setTyping(false);
      timer.current = null;
    }, 700);
  }

  return (
    <div className="jm-assistant">
      {open && (
        <div className="jm-chat">
          <header className="jm-chat-header">
            <div className="jm-chat-avatar">
              <Bot size={26} />
            </div>

            <div className="flex-1">
              <h2 className="font-bold text-white">
                JM.AI
              </h2>

              <p className="text-xs text-cyan-300">
                Assistente profissional
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar assistente"
              className="cursor-pointer text-slate-400 hover:text-white"
            >
              <X size={23} />
            </button>
          </header>

          <div className="jm-chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`jm-message ${
                  message.role === "user"
                    ? "jm-message-user"
                    : "jm-message-assistant"
                }`}
              >
                {message.content}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="jm-suggestions">
                {suggestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={typing}
                    onClick={() =>
                      sendMessage(question)
                    }
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {typing && (
              <div className="jm-typing">
                <span />
                <span />
                <span />
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            className="jm-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder="Faça uma pergunta..."
              aria-label="Sua pergunta"
              maxLength={300}
            />

            <button
              type="submit"
              disabled={typing || !input.trim()}
              aria-label="Enviar pergunta"
            >
              <Send size={19} />
            </button>
          </form>

          <p className="px-3 pb-3 text-center text-[10px] text-slate-400">
            Assistente informativo baseado em respostas predefinidas. Não utiliza IA generativa.
          </p>
        </div>
      )}

      <button
        type="button"
        className="jm-assistant-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={
          open
            ? "Fechar assistente"
            : "Abrir assistente profissional"
        }
      >
        {open ? (
          <X size={27} />
        ) : (
          <MessageCircle size={27} />
        )}
      </button>
    </div>
  );
}

