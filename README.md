
# Agenda de contatos 📒

Projeto 2 do curso Programador Mobile. Uma agenda de contatos desenvolvida em JavaScript, com funções para cadastrar, editar, remover, pesquisar e organizar contatos.

A agenda permite visualizar os contatos pelo terminal e também por uma página web.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Jest
- HTML
- CSS

## Como executar o projeto

Na pasta do projeto, execute:

```bash
npm install
npm test
npm run agenda
```

Para pesquisar contatos pelo nome ou telefone:

```bash
npm run agenda -- mar
```

## A agenda no navegador

Para abrir a página web, execute:

```bash
npx serve .
```

Depois, acesse:

http://localhost:3000/web/

![Página da Agenda de Contatos](docs/agenda.png)

## Estrutura do projeto

- `src/data/`: contatos de exemplo.
- `src/regras/`: funções e testes da agenda.
- `src/scripts/`: execução pelo terminal.
- `web/`: página web do projeto.
- `docs/`: imagem da página para o README.
