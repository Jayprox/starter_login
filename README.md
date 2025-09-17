# 🟢 Starter Login App (React Template)

A **plug-and-play login template** for React projects.\
This repository provides a simple, accessible login page with a success
modal that you can copy or integrate into any React application.

------------------------------------------------------------------------

## ✨ Features

-   **Reusable Component** -- Drop the `LoginPage` component into any
    React project.
-   **Client-Side Validation** -- Basic username/password check with
    inline error messaging.
-   **Accessible Modal** -- Success modal supports:
    -   `Escape` key to close
    -   Focus return to the login button
    -   Screen-reader friendly attributes (`role="dialog"`,
        `aria-modal`, `role="alert"` for errors)
-   **Dark / Retro-Futuristic Styling** -- Ready-to-customize CSS.

------------------------------------------------------------------------

## 🚀 Quick Start

1.  **Clone the repo**

    ``` bash
    git clone https://github.com/<your-username>/starter_login_app.git
    cd starter_login_app
    ```

2.  **Install dependencies**

    ``` bash
    npm install
    # or
    yarn install
    ```

3.  **Run the dev server**

    ``` bash
    npm start
    # or
    yarn start
    ```

    App will be available at **http://localhost:3000**.

------------------------------------------------------------------------

## 🗂 Project Structure

    starter_login_app/
    ├─ src/
    │  ├─ auth/
    │  │  └─ TestUser.js      # Demo credentials (edit as needed)
    │  ├─ components/
    │  │  └─ LoginPage.jsx    # Main login component + modal
    │  ├─ styles/
    │  │  └─ LoginPage.css    # Dark themed styling
    │  └─ index.js
    └─ public/

------------------------------------------------------------------------

## 🧩 Using This Template in Your Own App

You can copy the `LoginPage.jsx` and `LoginPage.css` (plus the small
`TestUser.js` demo file) into an existing React project.

Example:

``` jsx
import LoginPage from './components/LoginPage';

function App() {
  return <LoginPage />;
}

export default App;
```

Then update the `TEST_USER` credentials or wire it to your own
authentication logic.

------------------------------------------------------------------------

## ⚙️ Customization

-   **Credentials**: Replace `src/auth/TestUser.js` with real auth calls
    or an API.
-   **Styling**: Edit `src/styles/LoginPage.css` to match your
    brand/theme.
-   **Routing**: Add `react-router` or another router for navigation
    after successful login.

------------------------------------------------------------------------

## 🛠 Tech Stack

-   React 18+
-   Plain CSS (no CSS framework required)

------------------------------------------------------------------------

## 📄 License

MIT License -- free to use, modify, and distribute.

------------------------------------------------------------------------

### 💡 About

This project is meant to serve as a **starter template** to accelerate
new React apps that need a quick, styled login page and modal example.
It is **not** a production-ready authentication system.
