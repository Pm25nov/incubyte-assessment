# Parabank Automation Assessment

Automation framework for testing the sign up and login flow
on Parabank demo application.

## Tech Stack
- Playwright (JavaScript)
- Cucumber BDD
- Page Object Model (POM)

## Project Structure

features/          - BDD feature files
pages/             - Page Object Model classes
step-definitions/  - Step implementations
support/           - Browser setup
reports/           - Test reports

## Test Scenario Covered
1. User registers on Parabank with valid details
2. User logs in using the registered credentials
3. Account balance is printed to console post-login

## How to Run
npm install
npx playwright install chromium
npm test

## Author
Prashant Mehra