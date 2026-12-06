# React State Management - Learning Lab 🧠⚛️

Welcome to my **React State Management Learning Repository**! This repo is dedicated to understanding and implementing different state management techniques in React, from basic Hooks to advanced libraries like Redux.

Yahan main apne daily learning code, practice components, aur mini-projects push karta hoon jo state management ko samajhne me help karte hain.

---

## 📚 Topics Covered (Learning Roadmap)

Yahan tak ka safar complete ho chuka hai ya chal raha hai:

- [x] **Local State** - `useState` Hook ke basics
- [x] **Lifting State Up** - Parent-child components ke beech data sharing
- [x] **Context API** - Prop drilling se bachne ke liye global state
- [x] **useReducer Hook** - Complex state logic handle karna (e.g., Task Reducer)
- [ ] **Redux Toolkit** - Industry standard state management (In Progress 🚧)
- [ ] **Zustand / Recoil** - Lightweight alternatives (Future learning)

---

## 🛠️ Tech Stack & Tools

- **Frontend:** React.js (Vite)
- **State Management:** React Hooks (`useState`, `useReducer`), Context API, Redux (practicing)
- **Styling:** CSS3 (Flexbox, Grid)
- **Version Control:** Git & GitHub

---

## 📂 Current Project Structure

Ye folder structure dikhata hai ki humne state management ke liye code kaise organize kiya hai:

```text
src/
├── components/          # UI Components (Navbar, Home, Login, TaskList, etc.)
├── context/             # Context API files (if used)
├── reducers/            # Reducers for useReducer / Redux
│   └── taskReducer.js   # Handles actions like ADD_TASK, DELETE_TASK, SET_FILTER
├── store/               # Redux store configuration (if using Redux Toolkit)
├── App.jsx              # Main component connecting everything
├── main.jsx             # React entry point (wrapped with Provider if needed)
└── index.css            # Global styles
