# PetDev — E-commerce PetShop

Aplicação front-end de um e-commerce de produtos para pets, desenvolvida com **React**, **TypeScript**, **Vite**, **Tailwind CSS v4** e **Context API**, consumindo uma API fake com **JSON Server**.

**Acesse a aplicação online:** https://petdev-context.vercel.app/

## Funcionalidades

- **Página Home (`/`)**
  - Listagem de produtos consumidos via API (`http://localhost:3000/products`).
  - Grid responsivo de cards com imagem, título, preço formatado em Real (`BRL`) e botão para adicionar ao carrinho.
- **Cabeçalho (`Header`)**
  - Identidade visual da loja com navegação para a Home.
  - Ícone do carrinho com badge dinâmico exibindo a quantidade de itens adicionados.
- **Página do Carrinho (`/cart`)**
  - Listagem dos produtos adicionados ao carrinho.
  - Controles para aumentar (`+1`) e diminuir (`-1`) a quantidade de cada item, removendo automaticamente quando chegar a zero.
  - Cálculo em tempo real do **subtotal** por produto e do **total geral** da compra.
  - Botão **Finalizar compra** que limpa o carrinho e exibe uma confirmação de sucesso na tela.
  - Notificações em tempo real com **React Toastify** ao adicionar/remover produtos, finalizar a compra ou em caso de erro ao carregar a API.
  - Estado vazio amigável com link para retornar à loja.

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [React Router](https://reactrouter.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Toastify](https://fkhadra.github.io/react-toastify/) para notificações de feedback ao usuário
- **Context API** para gerenciamento de estado global do carrinho
- [JSON Server](https://github.com/typicode/json-server) para simulação da API REST (`db.json`)

## Estrutura do Projeto

```text
petdev/
├── api/
│   └── products.js                # Serverless Function da Vercel (/api/products)
├── db.json                        # Base de dados fake de produtos (JSON Server)
├── vercel.json                    # Rewrites para rotas SPA e /api na Vercel
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx                    # Configuração de rotas e CartProvider
    ├── main.tsx                   # Ponto de entrada da aplicação
    ├── index.css                  # Importação do Tailwind CSS
    ├── components/
    │   ├── CardProduct/           # Card individual de produto
    │   └── Header/                # Cabeçalho com ícone e badge do carrinho
    ├── context/
    │   └── cartContext.tsx        # Context API (cart, total, add, remove, clear)
    ├── layout/                    # Layout base com Header + Outlet
    └── pages/
        ├── Home/                  # Vitrine de produtos
        └── Cart/                  # Página do carrinho e finalização de compra
```

## Como Rodar o Projeto Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)
- `npm`

### 1. Instalar as dependências

```bash
npm install
```

### 2. Iniciar a API fake (JSON Server)

Em um terminal, na raiz do projeto, execute:

```bash
npx json-server --watch db.json --port 3000
```

*(Caso tenha o `json-server` instalado globalmente, também pode rodar `json-server --watch db.json`.)*

A API ficará disponível em `http://localhost:3000/products`.

### 3. Iniciar a aplicação React

Em outro terminal, execute:

```bash
npm run dev
```

Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Deploy na Vercel

O projeto já está preparado para deploy direto na [Vercel](https://vercel.com/) sem necessidade de subir o `json-server` separadamente:

- Em **desenvolvimento** (`npm run dev`), a aplicação consome `http://localhost:3000/products` (JSON Server).
- Em **produção** (Vercel), a aplicação consome automaticamente `/api/products`, servido pela Serverless Function em `api/products.js` a partir do `db.json`.
- O arquivo `vercel.json` garante o redirecionamento correto das rotas do React Router (como `/cart`) sem erro 404 ao recarregar a página.

## Scripts Disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento com Vite.
- `npm run build` — valida o TypeScript (`tsc -b`) e gera o build de produção.
- `npm run lint` — executa o ESLint no projeto.
- `npm run preview` — pré-visualiza o build de produção localmente.
