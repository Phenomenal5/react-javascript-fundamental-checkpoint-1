# React Product Card Project

A simple React application built to practice **React components**, **JSX**, and **React-Bootstrap**.  
This project demonstrates how to split UI into reusable components and display them inside a styled card.

---

## 📖 Project Overview
This project was created as a learning exercise to:

- Initialize a React project using **create-react-app**.
- Store product details inside a **JSON object** (`product.js`).
- Build four separate components for product details:
  - `Name.js`
  - `Price.js`
  - `Description.js`
  - `Image.js`
- Assemble all components into a **React-Bootstrap Card** inside `App.js`.
- Display a personalized greeting:
  - If a first name is provided → show “Hello, [Name]!” and an image.
  - If no name is provided → show “Hello, there!”.

---

## ⚙️ Built With
- [React](https://react.dev/) – A JavaScript library for building user interfaces.
- [Create React App](https://create-react-app.dev/) – Bootstrapping React applications.
- [React-Bootstrap](https://react-bootstrap.github.io/) – Bootstrap components for React.
- [Bootstrap](https://getbootstrap.com/) – CSS framework for responsive design.

---

## ✅ Prerequisites
Before running this project, ensure you have installed:

- [Node.js](https://nodejs.org/) (v14 or later)
- npm (comes with Node.js) or [Yarn](https://yarnpkg.com/)
- A code editor like [Visual Studio Code](https://code.visualstudio.com/)

Check installation:
```bash
node -v
npm -v
```

## 💻 Installation & Setup

### 1. Clone the repository
```
git clone <your-repository-url>
cd <project-name>
```

### 2. Install dependencies
```
npm install
```

### 3. Start the development server
```
npm start
```

The app will be available at http://localhost:3000
.

## 📂 Project Structure
```
src/
├── App.js             # Root component that assembles everything
├── product.js         # JSON object with product data
├── Name.js            # Component rendering product name
├── Price.js           # Component rendering product price
├── Description.js     # Component rendering product description
├── Image.js           # Component rendering product image
├── index.js           # Entry point of the app
└── reportWebVitals.js # Optional performance monitoring
```
## 🖼 Features

- ✅ Reusable components for product details

- ✅ Styled card with React-Bootstrap

- ✅ Dynamic greeting message:

    - “Hello, [Name]!” with an image if name is provided

    - “Hello, there!” if not

- ✅ Beginner-friendly structure for learning React

## 🛠 Available Scripts

In the project directory, you can run:
```
npm start ``` → Runs the app in development mode.
```
npm test ``` → Launches the test runner.
```
npm run build ``` → Builds the app for production.
```
npm run eject ``` → Exposes configurations (irreversible).

## 🔗 Resources

- React Documentation

- React-Bootstrap Documentation

- Bootstrap Documentation

- Create React App Documentation