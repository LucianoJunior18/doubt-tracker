# 📚 Doubt-Tracker

Aplicação para registrar e organizar dúvidas durante os estudos,
desenvolvida com React, TypeScript e Tailwind CSS.

## 💡 O Problema

Estudantes que fazem faculdade e curso ao mesmo tempo acumulam dúvidas
durante as aulas, mas raramente as anotam no momento em que surgem.
O resultado é chegar ao fim da aula sem lembrar o que não entendeu.

## ✨ Funcionalidades

- 🔐 Login e cadastro de usuário
- ➕ Registrar dúvidas com matéria, prioridade e data limite
- ✅ Marcar dúvida como resolvida
- 📝 Anotar o que aprendeu ao resolver uma dúvida
- 🗂️ Filtrar por status (todas, pendentes, resolvidas)
- 📊 Contador de dúvidas pendentes por matéria
- 🌙 Modo escuro
- 📱 Responsivo (mobile e desktop)

## 🛠️ Tecnologias

- [React](https://react.dev/) com componentes funcionais
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/) — ícones
- [MockAPI](https://mockapi.io/) — API REST

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js instalado
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/doubt-tracker.git

# Entre na pasta
cd doubt-tracker

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

Acesse **http://localhost:5173** no navegador.

## 🗂️ Estrutura do projeto
```
src/
├── components/     # Componentes reutilizáveis (DoubtCard, DoubtForm)
├── contexts/       # Contexto de autenticação
├── hooks/          # Hooks customizados (useDoubts, useAuth)
├── pages/          # Páginas da aplicação (Home, Login)
├── routes/         # Proteção de rotas
├── services/       # Chamadas à API (doubtService, authService)
└── types/          # Interfaces TypeScript
```

## 🔗 Links

- 🌐 Deploy: [doubt-tracker.vercel.app](https://doubt-tracker.vercel.app)
- 📄 PRD: [PRD.md](./PRD.md)

## ⚠️ Observações

- A autenticação usa MockAPI sem criptografia de senha — adequado para
  fins acadêmicos, não recomendado para produção.
- Não foi implementada confirmação ao deletar dúvidas pois o fluxo de uso
  é rápido e a fricção extra prejudicaria a experiência. Justificativa
  detalhada no PRD.