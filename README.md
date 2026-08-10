# 🚀 OrangeHRM Playwright Automation

Framework de automação E2E criado com **Playwright + TypeScript** para testes da aplicação OrangeHRM.

O projeto segue uma arquitetura baseada em boas práticas utilizadas em times de QA Automation/SDET, utilizando Page Objects, Fixtures e separação de dados para facilitar manutenção e evolução da suíte de testes.

---

## 🛠️ Stack

* 🎭 Playwright
* 📘 TypeScript
* 🟢 Node.js
* 📦 npm
* 🔄 GitHub Actions (em evolução)

---

## 📁 Estrutura do projeto

```text
orangehrm-playwright

├── tests/
│   └── e2e/
│       └── login.spec.ts
│
├── pages/
│   └── LoginPage.ts
│
├── fixtures/
│   └── test.ts
│
├── data/
│   ├── users.ts
│   └── messages.ts
│
├── utils/
│
├── playwright.config.ts
└── package.json
```

---

## 🏗️ Arquitetura

### 📄 Tests

Local onde ficam os cenários de teste.

Exemplo:

```text
tests/e2e/login.spec.ts
```

Responsável por validar os fluxos da aplicação sem conhecer detalhes de implementação.

---

### 🖥️ Page Objects

Centraliza os elementos e ações das páginas.

Exemplo:

```text
pages/LoginPage.ts
```

Mantém:

* Locators
* Ações da página
* Métodos reutilizáveis

Exemplo:

```typescript
await loginPage.login(username, password);
```

---

### 🧩 Fixtures

Gerenciamento das dependências utilizadas nos testes.

Permite utilizar Page Objects diretamente:

```typescript
test('login', async ({ loginPage }) => {

    await loginPage.open();

});
```

---

### 📚 Test Data

Dados utilizados durante a execução dos testes.

Exemplo:

```text
data/users.ts
```

Centraliza usuários e informações de teste, evitando dados espalhados pelos cenários.

---

### 💬 Messages

Mensagens esperadas da aplicação ficam centralizadas.

Exemplo:

```text
data/messages.ts
```

Evita valores fixos dentro dos testes e facilita manutenção.

---

# ▶️ Executando o projeto

## Instalar dependências

```bash
npm install
```

## Instalar browsers do Playwright

```bash
npx playwright install
```

## Executar testes

Modo padrão:

```bash
npx playwright test
```

Modo visual:

```bash
npx playwright test --ui
```

Modo debug:

```bash
npx playwright test --debug
```

Executar mostrando o navegador:

```bash
npx playwright test --headed
```

---

# ✅ Cenários automatizados

## Login

* ✅ Login realizado com sucesso
* 🚧 Login com credenciais inválidas
* 🚧 Logout

---

# 📌 Próximos passos

* [ ] Criar novos Page Objects
* [ ] Adicionar testes de API
* [ ] Criar massa de dados dinâmica com Faker
* [ ] Adicionar relatórios com Allure
* [ ] Configurar pipeline CI/CD
* [ ] Executar testes via Docker
* [ ] Adicionar execução paralela

---

## 🎯 Objetivo

Criar um framework de automação escalável aplicando conceitos utilizados em ambientes reais de QA Automation/SDET, priorizando organização, reutilização e facilidade de manutenção.

---

👨‍💻 Desenvolvido como projeto de estudo e evolução contínua em automação de testes.
