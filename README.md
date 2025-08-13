
# Painel Cypress API
![painel](painel.jpg)

Este projeto fornece um **painel web** para rodar testes de API com **Cypress** e visualizar os resultados em tempo real.  
O painel mostra **nome do teste**, **status (passou/falhou)**, **tempo de execução** e **log detalhado**.

---

## 📁 Estrutura do projeto

```
painel-cypress-api/
├─ cypress/
│  ├─ e2e/
│  │  └─ api/
│  │     ├─ get_users.cy.js
│  │     └─ post_login.cy.js
├─ index.html
├─ server.js
└─ package.json
```

- `cypress/e2e/api/` – contém os testes de API.  
- `index.html` – painel web para rodar testes e exibir resultados.  
- `server.js` – servidor Node que executa o Cypress e retorna os resultados como JSON.  

---

## ⚡ Requisitos

- Node.js v22+  
- NPM  
- Cypress instalado no projeto (`npm install cypress --save-dev`)  

---

## 🚀 Como rodar

1. Instale dependências:

```bash
npm install
```

2. Inicie o servidor:

```bash
node server.js
```

O servidor vai rodar na porta `3001`.

3. Abra o `index.html` no navegador.

4. Selecione o teste que deseja rodar ou "Todos os testes" e clique em **Rodar Teste**.

O painel irá exibir:

- Nome completo do teste  
- Status ✅ ou ❌  
- Tempo em segundos  
- Log detalhado do Cypress

---

## 🧪 Adicionando novos testes

1. Crie um arquivo `.cy.js` dentro de `cypress/e2e/api/`.  
2. Escreva seus testes de API usando Cypress normalmente.  
3. O painel automaticamente listará o novo teste no select (adicione a `<option>` no `index.html`).  

---

## 📌 Observações

- O painel depende do Cypress gerar **JSON** (`--reporter json`).  
- Todos os testes devem estar dentro da pasta `cypress/e2e/api/`.  
- Para rodar todos os testes, selecione a opção `Todos os testes`.  

---

## 🛠️ Tecnologias

- Node.js + Express  
- Cypress  
- Tailwind CSS para estilização do painel  

---

## 👨‍💻 Autor

- Desenvolvido por Danilo Policarpo
