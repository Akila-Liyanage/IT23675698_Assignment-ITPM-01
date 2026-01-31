# IT3040 - Assignment 1 - IT23675698

This repository contains the automated test suite for **Assignment 1 (Option 1)** of the module **IT3040 - ITPM**. 
The project uses **Playwright** to test the functional and UI aspects of the [SwiftTranslator](https://www.swifttranslator.com/) website (Singlish to Sinhala conversion).

## Student Details
* **Name:** Prasad H L A
* **Registration Number:** IT23675698
* **Module:** IT3040 - ITPM

---

## Prerequisites
Before running the tests, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v14 or higher)
* npm (Node Package Manager)

## Installation Instructions

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Akila-Liyanage/IT23675698_Assignment-ITPM-01.git](https://github.com/Akila-Liyanage/IT23675698_Assignment-ITPM-01.git)
    cd IT23675698_Assignment-ITPM-01
    ```

2.  **Install project dependencies:**
    ```bash
    npm install
    ```

3.  **Install Playwright browsers:**
    ```bash
    npx playwright install
    ```

---

## How to Run Tests

### 1. Run All Tests (Headless Mode)
To run all tests in the background (fastest method):
```bash
npx playwright test