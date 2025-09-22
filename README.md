# Playwright Performance Testing with TypeScript

This project is a Playwright setup for automated performance testing using TypeScript.

## Prerequisites

Ensure you have the following installed on your machine:

- **Node.js (v18 or later)**
- **Git** (for version control)
- **Visual Studio Code** (recommended)

## Setup Guide

### 1. Clone the Repository
If the project is hosted on Azure Repos or GitHub, clone it using:

```sh
git clone https://github.com/WaqarMuzzamil/aus-qa.git
cd AUS-QA
```

## Installing Dependencies

Before running tests, install the required dependencies by running:

```sh
npm install
```

## Installing Playwright Browsers

Playwright requires browser binaries to execute tests. Install them using:

```sh
npx playwright install
```

## Running Tests

### 1. Specify user credentials in config.ts file
You need to provide candidate and recruiter login credentials in config.ts file before running tests

### 2. Run All Playwright Tests
To execute all tests in the project, run:

```sh
npx playwright test tests/
```

### 3. Run a Specific Test File
To run a specific test file, use:

```sh
npx playwright test tests/<TestFileName>
```
