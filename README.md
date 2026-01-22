# 🧪 OrangeHRM Automation – Playwright

Automated UI tests for the **OrangeHRM Demo** application using **Playwright**.  
This project is part of my **QA Automation portfolio**.

🔗 **Demo site:** https://opensource-demo.orangehrmlive.com/

---

## 🚀 Tech Stack

- Playwright  
- TypeScript  
- Node.js  
- Dotenv  

---

## 📁 Project Structure

```
orangehrm-playwright/
├── tests/
│   └── login/
├── pages/
├── fixtures/
├── .env.example
├── playwright.config.ts
└── README.md
```
---
## 🔐 Credentials Setup

1.Credentials are stored securely using environment variables.
2.Create a .env file in the root folder

Add your credentials:

```
ORANGEHRM_USERNAME=Test
ORANGEHRM_PASSWORD=test123
```

⚠️ The ```.env``` file is ignored by Git and must not be committed.

---
## ▶️ Run the tests

Install dependencies:

```npm install```

Run all tests:

```npx playwright test```

Run with UI mode:

```npx playwright test --ui```

---

## 🧪 Test Coverage

<mark>Currently the project covers: <mark>

- Login with valid credentials
- Login with invalid credentials
- UI validation for error messages
- Session handling after login
- Page redirection after authentication

**More test scenarios will be added progressively.**
---
## 👤 Author

**Santiago Espindola**
QA Tester & Automation Engineer
