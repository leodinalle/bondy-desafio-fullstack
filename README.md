# Bondy - Desafio Fullstack

Este projeto foi desenvolvido como desafio técnico, com **backend em Node.js + GraphQL** e **frontend em React (Vite)**.

## 🚀 Tecnologias
- Backend: Node.js 20, Serverless, Apollo Server, GraphQL, MongoDB Atlas, Mongoose
- Frontend: React + Vite + TypeScript + React Router DOM

---

## 📦 Estrutura
packages/
backend/ -> API GraphQL
frontend/ -> Interface React

yaml
Copiar

---

## ⚙️ Como rodar

### Requisitos
- Node.js **20+** (usei nvm)
- Yarn

### Backend
```bash
cd packages/backend
yarn
yarn start
A API sobe em: http://localhost:3000/local/desafio

Testar login no GraphQL
graphql
Copiar
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    _id
    name
    email
    company
  }
}

Variables:

json
Copiar
{
  "email": "desafio@bondy.com.br",
  "password": "123456"
}
Frontend
bash
Copiar
cd packages/frontend
yarn
yarn dev
Abrir: http://localhost:5173

Fluxo
Página de Login

Ao logar com sucesso → redireciona para página Bem-vindo, exibindo dados do usuário.