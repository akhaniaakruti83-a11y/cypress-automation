# Cypress E2E Automation Framework

## Overview

This project is an End-to-End (E2E) Automation Framework developed using Cypress and JavaScript.

The framework follows the Page Object Model (POM) design pattern and supports Headless Chrome execution.

---

# Tech Stack

- Cypress
- JavaScript
- Node.js
- Chrome Browser

---

# Framework Features

- Page Object Model (POM)
- Headless Chrome Execution
- CSS Selectors and XPath Usage
- Reusable Page Classes
- Assertions and Validations
- Automatic Wait Handling
- Screenshot Capture on Failure
- Scalable Project Structure

---

# Project Structure

```bash
cypress-e2e-framework/
│
├── cypress/
│   ├── e2e/
│   │   ├── task1_upload.cy.js
│   │   ├── task2_dragdrop.cy.js
│   │   ├── task3_carousel.cy.js
│   │   ├── task4_calendar.cy.js
│   │   └── task5_amazon.cy.js
│   │
│   ├── fixtures/
│   │   └── sample.pdf
│   │
│   ├── pages/
│   │   ├── uploadPage.js
│   │   ├── dragDropPage.js
│   │   ├── pythonPage.js
│   │   ├── calendarPage.js
│   │   └── amazonPage.js
│   │
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

# Test Scenarios Covered

## Task 1 - Verify File Upload

- Open upload page
- Upload PDF file
- Verify successful upload

## Task 2 - Verify Drag and Drop

- Perform drag and drop action
- Verify drag-drop functionality

## Task 3 - Carousel Validation

- Navigate through website
- Verify image displayed
- Verify carousel displayed
- Open button in new tab

## Task 4 - Calendar Validation

- Open calendar page
- Verify calendar displayed
- Navigate to Monthly tab

## Task 5 - Amazon Search

- Search for "boat headphones"
- Fetch products below ₹3000

---

# Prerequisites

Ensure the following are installed:

- Node.js
- Google Chrome (Latest Version)

---

# Verify Installations

## Node.js

```bash
node -v
```

## npm

```bash
npm -v
```

---

# Installation Steps

## 1. Clone Repository

```bash
git clone <repository-url>
```

## 2. Navigate to Project Folder

```bash
cd cypress-e2e-framework
```

## 3. Install Dependencies

```bash
npm install
```

---

# Run Tests

Execute all test cases in headless mode:

```bash
npm run test
```

---

# Open Cypress Test Runner

```bash
npm run open
```

---

# Headless Execution

The framework is configured to run in headless Chrome mode using:

```bash
cypress run --browser chrome --headless
```

---

# Assertions Used

- should('contain.text')
- should('be.visible')
- should('exist')
- Text validation
- Visibility validation

---

# Plugins Used

- cypress-file-upload
- cypress-xpath

---

# Dependency Installation

Install all dependencies:

```bash
npm install
```

Additional plugins:

```bash
npm install --save-dev cypress-file-upload
npm install --save-dev cypress-xpath
```

---

# Reports & Screenshots

Screenshots are automatically captured on test failure.

Generated folders:

```text
cypress/screenshots/
cypress/videos/
```

---

# Common Issues & Solutions

## Cypress Not Recognized

Install Cypress using:

```bash
npm install cypress --save-dev
```

---

## Chrome Browser Issues

Update Chrome browser to latest version.

---

## Drag and Drop Failure

Some public demo websites throw internal JavaScript exceptions during drag-drop execution in headless mode. Exception handling is added inside:

```text
cypress/support/e2e.js
```

---

## Element Not Found

Verify:
- locator strategy
- page load
- dynamic rendering

---

# Design Pattern Used

- Page Object Model (POM)

---

# Why Cypress?

Cypress provides:
- Faster execution
- Automatic waits
- Better debugging
- Easy setup
- Stable execution for modern web applications

---

# Why Headless Execution?

Headless execution:
- Improves speed
- Supports CI/CD pipelines
- Reduces resource usage

---

# Future Enhancements

- Mochawesome Reporting
- Jenkins Integration
- GitHub Actions CI/CD
- Parallel Execution
- Cross-Browser Testing
- Data-Driven Framework

---

# Author

Akruti Akahni