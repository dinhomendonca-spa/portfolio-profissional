# JM.DEV — Portfólio Profissional

Portfólio de Jadson Freire de Mendonça, desenvolvedor Full Stack Júnior com IA, bacharel em Sistemas de Informação.

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0891B2?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

## Demonstração

- [Portfólio online](https://portfolio-profissional-gold.vercel.app/)
- [LinkedIn](https://www.linkedin.com/in/jadson-mendonca/)
- [GitHub](https://github.com/dinhomendonca-spa)

## Sobre o projeto

Aplicação web desenvolvida para apresentar projetos autorais, competências técnicas, formação acadêmica e trajetória profissional.

O projeto combina interfaces responsivas, animações, integração com a API do GitHub, acessibilidade, otimização de imagens e boas práticas de engenharia de software.

## Indicadores de qualidade

Resultados registrados pelo Lighthouse na build de produção local:

| Categoria | Pontuação |
|---|---:|
| Performance | 100/100 |
| Accessibility | 100/100 |
| Best Practices | 96/100 |
| SEO | 100/100 |
| Média aritmética | 99/100 |

### Validações técnicas

- Zero vulnerabilidades reportadas na auditoria npm local.
- ESLint aprovado sem erros ou avisos.
- TypeScript aprovado sem erros.
- Build de produção validada.
- Pipeline de integração contínua configurado com GitHub Actions.

As pontuações representam uma medição local e podem variar conforme o dispositivo, navegador e ambiente de hospedagem.

## Funcionalidades

- Interface responsiva com identidade visual futurista.
- Animações e elementos interativos.
- Galeria de projetos com carrossel e ampliação de imagens.
- Integração dinâmica com a API do GitHub.
- Indicadores técnicos e links para evidências de qualidade.
- Assistente profissional baseado em respostas predefinidas.
- Download de currículo em PDF.
- Metadados Open Graph.
- Sitemap e robots.txt.
- Otimização responsiva de imagens.
- Identificação acessível de elementos interativos.

## Arquitetura

```mermaid
flowchart TD
    A[Visitante] --> B[Next.js App Router]
    B --> C[Componentes React]
    B --> D[Camada de dados]
    D --> E[GitHub REST API]
    D --> F[Dados dos projetos]
    C --> G[Galeria de projetos]
    C --> H[Assistente profissional]
    C --> I[Currículo e contato]
    B --> J[SEO e metadados]
```

## Estrutura do projeto

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    robots.ts
    sitemap.ts
  components/
    ai-assistant.tsx
    animated-background.tsx
    contact.tsx
    experience.tsx
    github-projects.tsx
    github-stats.tsx
    profile-highlights.tsx
    project-gallery.tsx
    scroll-animation.tsx
  lib/
    github.ts
    profile.ts
    projects.ts
    site.ts
public/
.github/
  workflows/
    ci.yml
```

## Projetos em destaque

### Lojas AI

Plataforma SaaS multi-tenant de comércio eletrônico.

A versão de desenvolvimento incorpora:

- Segurança transacional.
- Row Level Security.
- Idempotência financeira.
- Controle de concorrência.
- Validação de assinatura de webhooks.
- Reconciliação financeira.
- 116 testes unitários aprovados.
- 286 verificações acumuladas, incluindo validações manuais, HTTP e SQL.
- Pipeline de integração contínua validado.

[Código-fonte atualizado](https://github.com/dinhomendonca-spa/lojas-ai/tree/fix/security-dependencies)

[Evidência do GitHub Actions](https://github.com/dinhomendonca-spa/lojas-ai/actions/runs/47577011158)

As melhorias financeiras descritas pertencem à versão de desenvolvimento e ainda não foram integralmente publicadas em produção.

### Atende AI

CRM inteligente para automação de atendimento comercial, gerenciamento de leads, integração com WhatsApp e inteligência artificial local.

A versão de desenvolvimento incorpora:

- Autenticação administrativa com Supabase Auth.
- Validação HMAC-SHA256 de webhooks.
- Autenticação entre serviços internos.
- RLS e restrição de privilégios no PostgreSQL.
- Índices únicos e integridade referencial.
- Três migrations validadas em PostgreSQL isolado.
- 23 testes unitários aprovados.
- 20 testes SQL aprovados.
- 27 verificações HTTP realizadas localmente.
- 70 verificações acumuladas.
- Primeira execução do GitHub Actions aprovada em 32 segundos.

[Demonstracao pública interativa](https://atende-ai-jadson.vercel.app)

[Código-fonte atualizado](https://github.com/dinhomendonca-spa/atende-ai/tree/fix/atende-quality)

[Evidências do GitHub Actions](https://github.com/dinhomendonca-spa/atende-ai/actions)

A demonstração pública utiliza dados fictícios e respostas simuladas. As integrações reais e a aplicação das migrations em produção ainda precisam de validação.

### ConnectAI

Plataforma full stack de comunicação e produção audiovisual.

- Videoconferência com arquitetura WebRTC e Socket.IO.
- Compartilhamento de tela e gravação local.
- Editor de vídeo com FFmpeg.wasm e exportação MP4.
- Next.js, React, TypeScript, Node.js e Supabase.
- 30 testes automatizados.
- 36 verificações de privilégios PostgreSQL aprovadas.
- 6 tabelas com RLS habilitado.
- Zero vulnerabilidades na última auditoria npm.
- Integração contínua com GitHub Actions.

**Demonstração:** https://connect-ai-demo.vercel.app/

**Studio:** https://connect-ai-demo.vercel.app/demo/studio/

**Código-fonte:** https://github.com/dinhomendonca-spa/connect-ai/tree/fix/connectai-quality

**CI:** https://github.com/dinhomendonca-spa/connect-ai/actions/runs/48211315224

A demonstração executa captura, gravação e edição local
no navegador. Chamadas remotas e serviços reais de IA
não estão disponíveis na versão demonstrativa.


## Executar localmente

```bash
git clone https://github.com/dinhomendonca-spa/portfolio-profissional.git
cd portfolio-profissional
npm ci
npm run dev
```

Acesse http://localhost:3000.

### Variáveis de ambiente

Configuração opcional em `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Em produção, utilize o endereço público do portfólio.

## Verificações de qualidade

```bash
npm audit --audit-level=low
npx eslint . --max-warnings 0
npm run build
npx tsc --noEmit
```

## Integração contínua

O workflow do GitHub Actions está configurado para validar:

1. Instalação de dependências.
2. ESLint.
3. Auditoria de segurança.
4. Build de produção.
5. TypeScript.

O pipeline foi validado remotamente pelo GitHub Actions na branch principal.

## Limitações e evolução

- A integração com o GitHub depende da disponibilidade e dos limites da API pública.
- O assistente profissional utiliza respostas predefinidas, sem IA generativa.
- As métricas do Lighthouse representam avaliações automatizadas e não substituem testes manuais.
- A cobertura de testes automatizados específicos do portfólio poderá ser ampliada futuramente.

## Autor

**Jadson Freire de Mendonça**

Desenvolvedor Full Stack Júnior | IA, Next.js, TypeScript, Python | Remoto

Bacharel em Sistemas de Informação — Universidade Estácio de Sá.

Inglês B1 — Intermediário.

Disponível para oportunidades de trabalho remoto.

- [LinkedIn](https://www.linkedin.com/in/jadson-mendonca/)
- [GitHub](https://github.com/dinhomendonca-spa)
- [Portfólio](https://portfolio-profissional-gold.vercel.app/)



## Experiência prática em engenharia de software

### Desenvolvimento
- Next.js, React, TypeScript, JavaScript e Tailwind CSS.
- Node.js, Python e APIs REST.
- PostgreSQL, Supabase, migrations e integridade relacional.

### Segurança de aplicações
- Autenticação e controle de acesso.
- Row Level Security e revisão de privilégios PostgreSQL.
- Validação de webhooks com HMAC.
- Rate limiting e validação de entradas.
- Idempotência, transações e controle de concorrência.
- Auditoria e atualização de dependências.

### Qualidade de software
- Testes unitários e de integração.
- Testes HTTP, Socket.IO e verificações SQL.
- Testes funcionais em aplicações publicadas.
- ESLint, TypeScript e Lighthouse.

### DevOps e ferramentas
- Git, GitHub, branches e controle de versão.
- Docker para ambientes isolados de desenvolvimento e testes.
- GitHub Actions para integração contínua.
- Vercel para publicação de aplicações web.
- Documentação técnica e diagramas de arquitetura.

### Evidências técnicas

| Projeto | Verificações acumuladas |
| --- | ---: |
| Lojas AI | 286 |
| Atende AI | 70 |
| ConnectAI | 66 |
| Total | 422 |

Os resultados incluem testes automatizados, verificações SQL
e validações manuais acumuladas. Não representam cobertura
de código nem certificação de segurança para produção.

Experiência adquirida por meio de projetos autorais,
desenvolvimento independente e validação prática.

