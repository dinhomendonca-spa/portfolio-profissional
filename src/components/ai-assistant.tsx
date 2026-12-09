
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
      "idioma", "ingles", "english",
      "b1", "fluencia", "intermediario"
    ],
    answer:
      "Jadson possui inglês intermediário, nível B1, conforme sua autoavaliação pelo Quadro Europeu Comum de Referência para Línguas.",
  },
  {
    keywords: [
      "teste", "testes", "seguranca",
      "pipeline", "ci", "vulnerabilidade",
      "qualidade", "idempotencia", "concorrencia"
    ],
    answer:
      "O Lojas AI possui 116 testes unitários aprovados e 286 verificações acumuladas. O Atende AI possui 43 testes versionados e 70 verificações acumuladas. As primeiras execuções do GitHub Actions foram aprovadas em 41 e 32 segundos, respectivamente. As últimas auditorias npm locais não reportaram vulnerabilidades. Consulte as evidências na seção de projetos. Esses resultados não representam garantia absoluta de segurança ou cobertura integral do código.",
  },
  {
    keywords: [
      "formacao", "faculdade", "graduacao",
      "estacio", "bacharel", "estudo"
    ],
    answer:
      "Jadson é bacharel em Sistemas de Informação pela Universidade Estácio de Sá, formado em 2019. Possui inglês intermediário, nível B1.",
  },
  {
    keywords: [
      "tecnologia", "stack", "linguagem",
      "react", "typescript", "programacao",
      "competencia", "habilidade"
    ],
    answer:
      "Sua stack inclui Next.js, React, TypeScript, JavaScript, Node.js, PostgreSQL, Supabase, Tailwind CSS, Docker, Git, GitHub Actions e APIs REST.",
  },
  {
    keywords: [
      "lojas", "e-commerce", "comercio",
      "checkout", "pagamento"
    ],
    answer:
      "O Lojas AI é uma plataforma SaaS multi-tenant de comércio eletrônico. Sua versão de desenvolvimento incorpora segurança transacional, RLS, idempotência, controle de concorrência, webhooks e reconciliação financeira. Foram registrados 116 testes unitários aprovados, 286 verificações acumuladas e uma execução bem-sucedida do GitHub Actions. As evidências estão disponíveis na seção de projetos.",
  },
  {
    keywords: [
      "atende", "whatsapp", "automacao",
      "inteligencia artificial"
    ],
    answer:
      "O Atende AI é um CRM inteligente desenvolvido com Next.js, TypeScript, PostgreSQL, Supabase, Python e Ollama. Sua versão de desenvolvimento possui autenticação administrativa, proteção criptográfica de webhooks, 43 testes versionados e 70 verificações acumuladas. A primeira execução do GitHub Actions foi aprovada em 32 segundos. A demonstração pública utiliza dados fictícios e respostas simuladas e está disponível em atende-ai-jadson.vercel.app.",
  },
  {
    keywords: [
      "projeto", "portfolio", "sistema",
      "aplicativo"
    ],
    answer:
      "Seus projetos autorais incluem Lojas AI, Atende AI, ConnectAI e uma plataforma multisite para criação de páginas profissionais.",
  },
  {
    keywords: [
      "remoto", "vaga", "contratacao",
      "disponivel", "oportunidade"
    ],
    answer:
      "Jadson busca oportunidades de trabalho remoto nas áreas de desenvolvimento Full Stack, Front-end e tecnologia.",
  },
  {
    keywords: [
      "experiencia", "carreira", "profissional",
      "trabalho"
    ],
    answer:
      "Sua trajetória inclui desenvolvimento independente de software, atuação no serviço público municipal e experiência anterior em análise comercial e indicadores de vendas.",
  },
  {
    keywords: [
      "github", "repositorio", "codigo"
    ],
    answer:
      "O GitHub profissional está disponível em github.com/dinhomendonca-spa. Você também pode consultar os repositórios diretamente neste portfólio.",
  },
  {
    keywords: [
      "contato", "email", "linkedin",
      "curriculo", "telefone"
    ],
    answer:
      "Você pode consultar os canais profissionais e baixar o currículo em PDF na seção de contato deste portfólio.",
  },
];

const suggestions = [
  "Qual é sua formação?",
  "Quais tecnologias utiliza?",
  "Qual é seu nível de inglês?",
  "Como valida a qualidade do código?",
  "Quais projetos desenvolveu?",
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
