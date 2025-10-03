# Architektura Na Froncie

## Project Overview

This repository contains the code for the "Architektura Na Froncie" (Architecture on the Frontend) training course. It's a comprehensive project designed to teach modern frontend development practices. The project is a monorepo, structured into two main parts:

* **`api`**: A mock REST API built with `json-server`. It provides the backend for the training exercises.
* **`webapp`**: A React application that serves as the main learning environment. It's built with Create React App and `react-app-rewired` for custom configuration.

The `webapp` is the core of the project, and it's where the majority of the training modules and code reside. It showcases a wide range of technologies and best practices, including:

* **Type-Safety**: The project is written in TypeScript.
* **Component-Driven Development**: It uses Storybook for developing and documenting UI components.
* **State Management**: It explores various state management solutions, including React Hooks, Context API, Redux, MobX, and XState.
* **Testing**: The project has a heavy emphasis on testing, with a comprehensive suite of tests, including:
  * Unit tests (Jest, React Testing Library, Enzyme)
  * Integration tests
  * End-to-end tests (Cypress, Puppeteer)
  * Visual regression tests (BackstopJS)
  * Accessibility tests (axe-core)
* **Reactive Programming**: It includes a module on RxJS.
* **Styling**: It uses Styled Components for styling.

## Building and Running

### Installation

To install the dependencies for both the `api` and `webapp`, run the following command in the root directory:

```bash
npm install
```

### Running the API

To start the mock API server, run the following command in the `api` directory:

```bash
npm start
```

The API will be available at `http://localhost:3001`.

### Running the Web Application

To start the React application in development mode, run the following command in the `webapp` directory:

```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Running Storybook

To start Storybook, run the following command in the `webapp` directory:

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006`.

### Running Tests

The `webapp` has a variety of test scripts. Here are some of the most common ones:

*   **Run all tests:**
    ```bash
    npm test
    ```
*   **Run unit tests:**
    ```bash
    npm run test:unit
    ```
*   **Run Cypress tests:**
    ```bash
    npm run test:cypress:run
    ```
*   **Run Puppeteer tests:**
    ```bash
    npm run test:puppeteer:run
    ```

For a full list of test scripts, see the `scripts` section in `webapp/package.json`.

## Development Conventions

*   **Linting**: It uses ESLint with a TypeScript configuration to enforce code quality.
*   **Git Hooks**: It uses Husky to run scripts before committing.
*   **Modular Structure**: The code is organized into modules, with each module having its own dedicated folder in `webapp/src/lessons`.
*   **Testing**: As mentioned above, the project has a strong emphasis on testing. New features should be accompanied by tests.
