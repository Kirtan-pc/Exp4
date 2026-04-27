# ⚛️ Lab Experiment 4 — React Application with Fetch API
### Subject: Web Engineering & Browser Languages (WEBL)
### Aim: Create a simple React application that displays a list of items fetched from an API using the Fetch API. Display each item as a component with its own state.

---

## 📁 Project Structure

```
my-react-app/
│
├── node_modules/     → Contains all installed npm dependencies (after running npm install)
├── public/           → Static files like index.html
├── src/
│   ├── App.jsx       → Main component: Fetches data & renders the list
│   ├── Item.jsx      → Child component: Displays a single item with its own state
│   └── main.jsx      → Entry point: Mounts the React app to the DOM
│
├── package.json      → Project settings, scripts, and list of dependencies
└── README.md         → This file
```

---

## ▶️ STEPS TO CREATE & RUN REACT JS PROGRAM

### Step 1: Install Node.js
1. Go to **https://nodejs.org** and install it.
2. Open Command Prompt and verify:
   ```bash
   node -v
   npm -v
   ```

### Step 2: Install VS Code
Download and install from: **https://code.visualstudio.com/docs/?dv=win64user**

### Step 3: Create the React App
Run the following in your terminal:
```bash
npm create vite@latest my-react-app
# Project name → Press Enter to keep my-react-app
# Select framework → Choose React
# Select variant → Choose JavaScript
```

### Step 4: Go into Project Folder
```bash
cd my-react-app
```

### Step 5: Install Dependencies
```bash
npm install
```

### Step 6: Run the React App
```bash
npm run dev
```

### Step 7: View in Browser
Open your browser and navigate to: **http://localhost:5173**

---

# 📚 TERMINOLOGY & DEFINITIONS

---

### 1. What is React?
React is an open-source **JavaScript library** developed by **Facebook (Meta)** used for building **User Interfaces (UIs)**. It is essentially used for creating single-page applications where data changes over time without reloading the page.

### 2. How does React Work?
React uses a **Component-Based Architecture**. You split the UI into independent, reusable pieces (components). When a component's state or data changes, React efficiently updates and renders just the right components automatically.

### 3. How is the JAVASCRIPT DOM?
The raw JavaScript DOM (Document Object Model) is a tree-like structure representing the HTML of a page. Modifying it directly (e.g., using `document.getElementById`) is slow and performance-heavy.
React works differently: It creates a **Virtual DOM** in memory. When changes occur, React updates the Virtual DOM first, compares it with the previous snapshot (a process called *Diffing*), and then updates **only the changed parts** in the real browser DOM (Reconciliation). This makes React very fast.

### 4. Usefulness of React
- **Reusability**: Components can be reused across the application.
- **Speed**: The Virtual DOM makes UI updates extremely fast.
- **Declarative**: You design simple views for each state, and React handles the DOM updates.
- **Ecosystem**: Huge community support and numerous available libraries.

### 5. Use and need of NVM
**NVM (Node Version Manager)** is a tool that allows developers to install and switch between multiple versions of Node.js on the same machine.
- **Need**: Different projects might require different Node.js versions. Older projects might break on the latest Node version, and NVM solves this by letting you switch versions seamlessly (e.g., `nvm use 16` or `nvm use 20`).

### 6. Fetch API
The **Fetch API** is a built-in modern JavaScript feature used to make HTTP requests (like GET or POST) to servers or APIs. It returns a Promise that resolves to the response of the request.

---

# ❓ VIVA QUESTIONS & ANSWERS

**Q1. What is the difference between `App.jsx` and `main.jsx`?**  
> `main.jsx` is the entry point of the React application. It grabs the root HTML element and renders the `App` component inside it. `App.jsx` is the main parent component where you've written your application logic and UI.

**Q2. Why does the `Item` component have its own state?**  
> Because each item needs to manage its own "Show/Hide Details" toggle independently. If the state was kept in `App.jsx`, clicking a button might toggle the details for all items at once. Keeping state in the child component ensures encapsulation.

**Q3. What does `useEffect` do in this experiment?**  
> `useEffect` is a Hook that runs side effects. In this app, it is used to call the Fetch API to get data from the server. The empty dependency array `[]` at the end ensures the fetch happens only once when the component initially loads.

**Q4. What command is used to start the Vite React server?**  
> `npm run dev`

**Q5. What port does Vite run on by default?**  
> `http://localhost:5173`

---
*Lab Experiment 4 · WEBL Practical · Academic Year 2025–26*
