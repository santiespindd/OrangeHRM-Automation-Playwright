🧪 OrangeHRM Automation – Playwright

This project is an automated test suite built with Playwright to validate the main functionalities of the OrangeHRM Demo application:

🔗 https://opensource-demo.orangehrmlive.com/

It is designed as a QA portfolio project, following industry best practices for:

Test automation

Test structure

Secure handling of credentials

CI-ready execution

🚀 Tech Stack

Playwright

TypeScript

Node.js

Dotenv (for environment variables)

📂 Project Structure
orangehrm-playwright/
│
├── tests/
│   ├── login/
│   │   ├── login.spec.ts
│   │   └── invalid-login.spec.ts
│
├── pages/
│   └── LoginPage.ts
│
├── fixtures/
│   └── auth.fixture.ts
│
├── .env.example
├── playwright.config.ts
├── package.json
└── README.md

🔐 Credentials Management

Credentials are stored using environment variables for security.

Create a .env file in the root of the project:

ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123


This file is not committed to Git.

An example file is provided:

.env.example

▶️ How to Run Tests

Install dependencies:

npm install


Run all tests:

npx playwright test


Run tests in UI mode:

npx playwright test --ui

🧪 Test Coverage

Currently the project covers:

Login with valid credentials

Login with invalid credentials

UI validation for error messages

Session handling after login

Page redirection after authentication

More test scenarios will be added progressively.

🧠 QA Best Practices Applied

✔ Page Object Model
✔ Data isolation using environment variables
✔ No hardcoded credentials
✔ Reusable login fixtures
✔ Clear and maintainable test structure

👤 Author

Santiago Espindola
QA Tester | Automation Engineer
