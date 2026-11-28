# FinGrow

## Introduction
Fin Grow is a web app which enhances the user day to day transactions with advanced features like adding and updating budget, making savings and checking progress.
This Project mainly focuses on the application of test driven development.

## Features of the App

**Transaction Management:** A system to manage all the transactions of the users.

**Budget Management:** A system to manage and allocate the budget across various categories.

**Savings Management:** A system to manage and able to set goals.

**Summary Report of the Account:** A report statement which has all the details related to the account including transactions, expenses and progress of the savings.

**Tracker:** A system where the savings and budget are tracked and indicates a messages if reached 90% of the target.

## TechStack
- Typescript
- jest

## Environment Setup

Refer to the official documentation of the jest with typescript:

- [Get Started](https://jestjs.io/docs/getting-started)

## Prerequisites

Make sure you have the following installed on your machine:

- Node.js
- Type Script
- Jest

## Installation

1. Clone the repository:

   ```bash
   git clone [text](https://github.com/ushasri2645/finGrow/tree/fingrow-1)

2.  Navigate to the project directory:

    ```bash
    cd fingrow-1

3. Install the dependencies:

    ```bash
    npm install

## Running App:
  To run
```bash
npm run dev

## Running the workspace locally

1. Use Node.js 22 or later. Start MongoDB for local development. The backend defaults to `mongodb://127.0.0.1:27017/fingrowDB`. Set `MONGODB_URI` to use Atlas or another database. For `npm run dev`, put it in `fingrow-backend/.env` or in the parent workspace’s `.env`. An exported shell variable takes precedence, followed by `fingrow-backend/.env`, then the workspace file. Docker Compose reads the workspace `.env` by default. To use `fingrow-backend/.env` with Compose, run `docker compose --env-file fingrow-backend/.env -f Docker-compose.yaml up --build` from the workspace root.
2. Run `npm install` and `npm run dev` from the backend directory. The API listens on port 5050 once MongoDB connects.
3. Run `npm install` and `npm start` from `Fingrow`. The frontend defaults to `http://localhost:5050/api`. Set `REACT_APP_API_URL` and `FRONTEND_ORIGINS` for other deployments.

The dashboard shows activity for the last 30 or 90 calendar days, grouped in UTC. Budget and goal progress reflect the current totals. Login returns a bearer session token for account endpoints. Set the same strong `SESSION_SECRET` across backend replicas if they share traffic.

### Optional AI budgeting ideas

Add `GROQ_API_KEY` to `fingrow-backend/.env` and restart the backend. For Docker, supply the same environment file with the Compose command above. Open **Insights** and select **Generate ideas**. FinGrow uses Groq’s `openai/gpt-oss-20b` model and sends aggregate spending totals and progress percentages only when you request ideas. Charts and calculated insights also work without a key.

[Groq structured outputs documentation](https://console.groq.com/docs/structured-outputs)
