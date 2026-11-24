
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
      "formacao", "faculdade", "graduacao",
      "senai", "estacio", "estudo"
    ],
    answer:
      "Jadson é bacharel em Sistemas de Informação pela Estácio, formado em 2019, e estudante de Desenvolvimento de Sistemas pelo SENAI.",
  },
  {
    keywords: [
      "tecnologia", "stack", "linguagem",
      "react", "typescript", "programacao",
      "competencia", "habilidade"
    ],
    answer:
      "Sua stack inclui Next.js, React, TypeScript, JavaScript, Node.js, PostgreSQL, Supabase, Tailwind CSS, Git e APIs REST.",
  },
  {
    keywords: [
      "lojas", "e-commerce", "comercio",
      "checkout", "pagamento"
    ],
    answer:
      "O Lojas AI é uma plataforma SaaS de comércio eletrônico, com catálogo, carrinho, checkout, gerenciamento de pedidos e integração de pagamentos.",
  },
  {
    keywords: [
      "atende", "whatsapp", "automacao",
      "inteligencia artificial"
    ],
    answer:
      "O Atende AI é um sistema de automação de atendimento pelo WhatsApp, com inteligência artificial, gerenciamento de conversas e qualificação de leads.",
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
        "Olá! Sou o JM.AI, assistente deste portfólio. Posso apresentar a formação, tecnologias e projetos do desenvolvedor.",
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
            Assistente baseado em informações
            profissionais predefinidas.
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
