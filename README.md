# Learn React Basics

An interactive, beginner-friendly React project built with **React + Vite** to explain React from scratch — with real-life analogies, live playgrounds, readable code snippets, and a clear walkthrough of the **component lifecycle**.

> You can **read this README** on its own to understand every concept, **and** run the interactive app to try each concept live in your browser.

---

## Table of Contents

1. [What Is React?](#what-is-react)
2. [Why Use React?](#why-use-react)
3. [Pros and Cons of React](#pros-and-cons-of-react)
4. [What Is Vite? (And Is It Related to React?)](#what-is-vite-and-is-it-related-to-react)
5. [How React Works (Flow Diagrams)](#how-react-works-flow-diagrams)
6. [Every Topic Explained (All 8 Lessons)](#every-topic-explained-all-8-lessons)
   - [1. Components & JSX](#1-components--jsx)
   - [2. Props (Passing Data)](#2-props-passing-data)
   - [3. State (`useState`)](#3-state-usestate)
   - [4. Events & Controlled Forms](#4-events--controlled-forms)
   - [5. Conditional Rendering](#5-conditional-rendering)
   - [6. Lists & Keys](#6-lists--keys)
   - [7. Component Lifecycle (`useEffect`)](#7-component-lifecycle-useeffect)
   - [8. Sharing State (Lifting Up & Context)](#8-sharing-state-lifting-up--context)
7. [React Interview Questions & Answers](#react-interview-questions--answers)
8. [Getting Started](#getting-started)
9. [Project Structure](#project-structure)

---

## What Is React?

**React** is a free, open-source **JavaScript library for building user interfaces (UIs)**, originally created by Meta (Facebook).

Instead of writing one giant HTML file and manually finding/changing DOM elements with JavaScript whenever something happens, React lets you:
- Break a webpage into small, reusable pieces called **components** (like a Navbar, Card, Button, or Form).
- Describe **what the UI should look like** for any given data (state).
- Let React automatically figure out **what changed** and update only those parts of the page.

The core mental model of React is:

```text
UI = function(state, props)
```

---

## Why Use React?

Before React (with plain HTML/JS or jQuery), keeping a complex webpage in sync with changing data was error-prone: you had to manually grab elements by ID, update text, add/remove classes, and track every corner of the DOM yourself.

React solves this by making UI development:
- **Declarative:** You describe the desired result; React handles the step-by-step DOM updates.
- **Component-Based:** Build a button or card once and reuse it across your entire app.
- **Predictable:** Data flows cleanly in one direction (parent → child), making bugs easier to trace.
- **Fast enough by default:** React batches updates and applies only the necessary changes to the real DOM.

---

## Pros and Cons of React

### Pros
- **Reusable components:** Faster development and consistent UI across large apps.
- **Massive ecosystem:** Thousands of mature libraries for routing, state, forms, animation, and UI kits.
- **Huge community & job demand:** Easy to find tutorials, answers, and career opportunities.
- **One skill, many platforms:** The same React concepts work for web apps (React / Next.js) and mobile apps (React Native).
- **Flexible:** It's a library, not a rigid all-or-nothing framework — you choose the tools you want.

### Cons
- **UI library only:** React doesn't include built-in routing, global state management, or data fetching opinions — beginners can face "choice fatigue" deciding what else to install.
- **JSX learning curve:** Mixing HTML-like markup inside JavaScript feels strange at first.
- **Re-render gotchas:** If you misunderstand `state`, `useEffect` dependencies, or `key` props, you can trigger extra renders or subtle bugs.
- **Fast-moving ecosystem:** Patterns evolve quickly (e.g., older tutorials use class components, modern React uses Hooks).
- **Extra build step required:** Browsers cannot run JSX directly, so you need a tool like **Vite** to turn your code into plain JavaScript.

---

## What Is Vite? (And Is It Related to React?)

**No, Vite is NOT a part of React.** They are two separate tools that work great together:

| Tool | What It Is | Its Job |
|------|-----------|---------|
| **React** | A **UI Library** | Lets you build components, manage state, and render interactive UIs. |
| **Vite** | A **Build Tool & Dev Server** | Turns your modern React/JSX code into fast, browser-ready HTML/CSS/JS. |

Why do we need Vite in this project?
1. **Browsers don't understand JSX** (`<h1>Hello {name}</h1>` inside a `.jsx` file). Vite translates JSX into regular JavaScript the browser can execute.
2. **Instant dev server:** When you run `npm run dev`, Vite starts a local server in milliseconds.
3. **Hot Module Replacement (HMR):** When you save a file, only that changed module refreshes in the browser — without losing your place or resetting state.
4. **Optimized production build:** When you run `npm run build`, Vite bundles and minifies your code into a fast `dist/` folder ready to deploy.

Vite is **framework-agnostic** — you can also use Vite with Vue, Svelte, Preact, Solid, or plain JavaScript. Here, it simply acts as the engine that compiles and serves our React code.

---

## How React Works (Flow Diagrams)

### 1. From Your Code to the Browser (React + Vite)

![From Your Code to the Browser (React + Vite Flow)](assets/react-vite-build-flow.svg)

> Mermaid source: [`assets/react-vite-build-flow.mmd`](assets/react-vite-build-flow.mmd)

### 2. How React Updates the Screen (State & Virtual DOM)

When a user clicks a button or types in an input, React does **not** reload the whole page or redraw every HTML tag. It updates only what actually changed:

![How React Updates the Screen (State & Virtual DOM Diffing)](assets/react-rendering-flow.svg)

> Mermaid source: [`assets/react-rendering-flow.mmd`](assets/react-rendering-flow.mmd)

### 3. One-Way Data Flow (Parent & Child)

![One-Way Data Flow (Props Down, Events Up)](assets/react-data-flow.svg)

> Mermaid source: [`assets/react-data-flow.mmd`](assets/react-data-flow.mmd)

### 4. Component Lifecycle (`useEffect`)

![React Component Lifecycle (useEffect)](assets/react-lifecycle-flow.svg)

> Mermaid source: [`assets/react-lifecycle-flow.mmd`](assets/react-lifecycle-flow.mmd)

### 5. Before React vs After React (What Changed & Benefits)

![Before React vs After React: How Existing Behaviour Changed and Benefits](assets/react-before-vs-after.svg)

> Mermaid source: [`assets/react-before-vs-after.mmd`](assets/react-before-vs-after.mmd)

| Area | Before React (Plain HTML / JS) | After React | Benefit |
|------|-------------------------------|-------------|---------|
| **DOM Updates** | Manually find nodes (`getElementById`) and edit `innerHTML` / `classList` | Update state once (`setState`); React diffs the Virtual DOM and patches changes | Fewer UI bugs & less boilerplate |
| **UI Structure** | Repeated HTML blocks across pages | Reusable function components | Write once, reuse everywhere |
| **Keeping UI in Sync** | Manually update every dependent widget on screen | Single source of truth (`state` drives every component) | Predictable, always-in-sync UI |
| **Performance** | Easy to trigger unnecessary full redraws | Batched updates & minimal real DOM mutations | Smoother, faster interactions |

---

## Every Topic Explained (All 8 Lessons)

Each lesson below maps to a standalone, cleanly commented file in [`src/lessons/`](src/lessons/).

### 1. Components & JSX
**File:** [`src/lessons/01-ComponentsAndJsx.jsx`](src/lessons/01-ComponentsAndJsx.jsx)

- **What it is:** A **component** is a JavaScript function (starting with a **Capital letter**) that returns **JSX** — an HTML-like syntax inside JavaScript.
- **Analogy:** Like LEGO bricks. Instead of building a whole house from one piece, you build small bricks and snap them together.
- **Key JSX rules:**
  - Use `className` instead of `class`.
  - Return a single root element (or a Fragment `<>...</>`).
  - Close every tag, including `<input />` and `<img />`.
  - Use curly braces `{ }` to insert JavaScript expressions inside JSX.

```jsx
function WelcomeBanner({ name }) {
  return <h2>Hello, {name}!</h2>;
}
```

### 2. Props (Passing Data)
**File:** [`src/lessons/02-PropsDemo.jsx`](src/lessons/02-PropsDemo.jsx)

- **What it is:** **Props** (short for *properties*) are read-only inputs passed from a **parent** component down to a **child** component — just like arguments passed to a function.
- **Analogy:** A coffee order written on a cup. The customer (parent) writes the order; the barista (child) reads it and makes the drink without altering the order.
- **Rule:** Data flows **one way** (parent → child). Never modify props inside the child component.

```jsx
function ProfileCard({ name, role }) {
  return <p>{name} — {role}</p>;
}

// Parent passes props down:
<ProfileCard name="Priya" role="Frontend Developer" />
```

### 3. State (`useState`)
**File:** [`src/lessons/03-StateDemo.jsx`](src/lessons/03-StateDemo.jsx)

- **What it is:** **State** is a component's built-in memory. Calling its setter function (like `setCount`) updates the value **and** tells React to re-render the UI.
- **Analogy:** A classroom whiteboard (state — everyone sees changes immediately) vs. a sticky note in your pocket (a plain variable — React doesn't know it changed).
- **In the demo:** Click both the React state counter and the plain variable button side by side to see why plain variables don't update the screen.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

### 4. Events & Controlled Forms
**File:** [`src/lessons/04-EventsAndForms.jsx`](src/lessons/04-EventsAndForms.jsx)

- **What it is:** React handles user interactions via camelCase event props (`onClick`, `onChange`, `onSubmit`). In a **controlled form**, React state holds the current value of every input.
- **Analogy:** A helpful assistant who writes down every letter you type into a notebook (`state`), so the app always knows the exact text and can validate or clear it anytime.
- **Important tip:** Always call `event.preventDefault()` inside `onSubmit` so the browser doesn't reload the page and wipe out your state.

```jsx
<form onSubmit={(e) => { e.preventDefault(); /* handle data */ }}>
  <input value={name} onChange={(e) => setName(e.target.value)} />
  <button type="submit">Submit</button>
</form>
```

### 5. Conditional Rendering
**File:** [`src/lessons/05-ConditionalRendering.jsx`](src/lessons/05-ConditionalRendering.jsx)

- **What it is:** Showing, hiding, or swapping UI elements based on state using standard JavaScript conditions.
- **Analogy:** A restaurant menu board that switches between *Breakfast* and *Lunch* depending on the time of day.
- **Common patterns:**
  - **Ternary (`condition ? A : B`):** Choose between two views.
  - **Logical AND (`condition && A`):** Show something or show nothing.

```jsx
{isLoggedIn ? <p>Welcome back!</p> : <p>Please sign in.</p>}
{hasBanner && <div className="banner">New lesson available!</div>}
```

### 6. Lists & Keys
**File:** [`src/lessons/06-ListsAndKeys.jsx`](src/lessons/06-ListsAndKeys.jsx)

- **What it is:** Turning an array of data into JSX elements using JavaScript's `.map()` method.
- **Why `key` matters:** React uses the `key` prop to track which item was added, changed, or removed. Think of keys like **student roll numbers** — even if students swap seats, you still know who is who.
- **Best practice:** Use a stable unique ID (`item.id`), not the array index, whenever items can be added, removed, or reordered.

```jsx
<ul>
  {items.map((item) => (
    <li key={item.id}>{item.text}</li>
  ))}
</ul>
```

### 7. Component Lifecycle (`useEffect`)
**File:** [`src/lessons/07-LifecycleDemo.jsx`](src/lessons/07-LifecycleDemo.jsx)

Every React component goes through **three life stages**:

1. **Mount (Born):** The component appears on screen for the first time. Run initial setup (e.g., start a timer, fetch data, attach a listener).
2. **Update (Changes):** State or props change and the component re-renders. Re-run side effects only when values in the dependency array `[dep]` change.
3. **Unmount (Removed):** The component leaves the screen. Return a **cleanup function** to cancel timers or subscriptions so you don't leak memory.

- **Analogy:** A hotel guest — **Check-in** (Mount sets up the room), **During the stay** (Update refreshes towels when needed), and **Check-out** (Unmount turns off the lights and clears the room).

```jsx
import { useEffect } from 'react';

useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000); // Mount

  return () => {
    clearInterval(id); // Unmount cleanup
  };
}, []); // Empty array = run on Mount & cleanup on Unmount
```

**Modern Hooks vs. Legacy Class Lifecycle Methods:**

| Stage | Modern React (Hooks) | Legacy Class Components |
|-------|----------------------|-------------------------|
| **Mount** | `useEffect(() => { ... }, [])` | `componentDidMount()` |
| **Update** | `useEffect(() => { ... }, [dep])` | `componentDidUpdate()` |
| **Unmount** | `return () => { cleanup }` | `componentWillUnmount()` |

### 8. Sharing State (Lifting Up & Context)
**File:** [`src/lessons/08-SharingState.jsx`](src/lessons/08-SharingState.jsx)

- **Lifting State Up:** When two sibling components need to stay in sync (like a Celsius input and a Fahrenheit readout), move the shared state up into their closest **common parent** and pass it down via props.
  - *Analogy:* Two siblings sharing one calendar on the kitchen fridge instead of keeping two mismatched calendars in their rooms.
- **React Context (`createContext` / `useContext`):** When many deeply nested components need the same value (like a theme color or logged-in user), Context lets you broadcast it directly without passing props through every middle component ("prop drilling").
  - *Analogy:* A building's intercom system that broadcasts directly to any room.

---

## React Interview Questions & Answers

You can also practice these interactively (with search & category filters) in [`src/lessons/09-InterviewQuestions.jsx`](src/lessons/09-InterviewQuestions.jsx).

1. **What is React and how is it different from a framework like Angular?**  
   React is a JavaScript library focused solely on building UIs (the View layer). Unlike full frameworks that include routing, forms, and HTTP clients out of the box, React lets you pick the tools you want.

2. **What is JSX? Can browsers read it directly?**  
   JSX (JavaScript XML) lets you write HTML-like syntax inside JavaScript. Browsers cannot read JSX directly — build tools like **Vite** transform JSX into regular JavaScript calls before it runs.

3. **What is the difference between Props and State?**  
   **Props** are read-only inputs passed from parent to child (like function arguments). **State** is mutable memory owned inside a component that triggers a re-render whenever it changes.

4. **Why does React require a unique `key` prop in lists?**  
   Keys help React identify which items were added, changed, or removed across re-renders. Using stable unique IDs (`item.id`) instead of array indexes prevents UI bugs when lists are reordered or filtered.

5. **What is the Virtual DOM and how does reconciliation work?**  
   The Virtual DOM is an in-memory JavaScript representation of the real DOM. On state changes, React creates a new tree, compares it to the previous one (diffing), and updates only the minimal parts that changed in the real DOM.

6. **What is the difference between controlled and uncontrolled components?**  
   In a **controlled** component, React state holds the input value (`value` + `onChange`). In an **uncontrolled** component, the DOM manages the value internally and you read it with a ref (`useRef`).

7. **What are the three lifecycle phases of a React component?**  
   **Mount** (inserted into the DOM), **Update** (re-renders on state/props change), and **Unmount** (removed from the DOM, running cleanup).

8. **How does the dependency array in `useEffect` work?**  
   - *No array:* runs after every render.  
   - *Empty array `[]`:* runs once on Mount (and cleanup runs on Unmount).  
   - *With values `[count]`:* runs on Mount and whenever any listed dependency changes.

9. **Why is the cleanup function in `useEffect` important?**  
   It cancels timers (`clearInterval`), aborts fetches, or removes event listeners before unmount or re-execution, preventing memory leaks and duplicate side effects.

10. **What are the two main Rules of Hooks?**  
    (1) Only call Hooks at the top level (never inside loops, conditions, or nested functions). (2) Only call Hooks inside React function components or custom Hooks.

11. **What does "lifting state up" mean?**  
    Moving shared state from sibling components into their closest common parent and passing the value and setter down as props so both stay in sync.

12. **What is prop drilling and how do you avoid it?**  
    Passing props through multiple middle components that don't need them just to reach a deep child. Avoid it with component composition (`children`), React Context (`useContext`), or state libraries for larger apps.

13. **What is the difference between `useMemo`, `useCallback`, and `React.memo`?**  
    `useMemo` caches a computed value; `useCallback` caches a function reference; `React.memo` skips re-rendering a component if its props haven't changed. Use them when profiling shows an actual bottleneck.

14. **Why are state updates batched/asynchronous in React?**  
    Calling `setCount(count + 1)` schedules an update instead of mutating immediately, so React can batch multiple updates for performance. Use a functional updater (`setCount(prev => prev + 1)`) when the next state depends on the previous one.

15. **What is Vite, and why is it used with React?**  
    Vite is a fast, framework-agnostic build tool and dev server (not part of React). It compiles JSX, provides instant Hot Module Replacement (`npm run dev`), and creates optimized production bundles (`npm run build`).

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the Vite development server
npm run dev

# 3. Build for production (outputs to dist/)
npm run build

# 4. Run linter (Oxlint)
npm run lint
```

## Project Structure

```text
learn-react-basic/
├── index.html                        # Entry HTML with page title & fonts
├── vite.config.js                    # Vite configuration (enables React plugin)
├── src/
│   ├── main.jsx                      # Mounts <App /> into the DOM
│   ├── index.css                     # Clean, responsive design tokens & styles
│   ├── App.jsx                       # Sidebar navigation, progress bar & routing
│   ├── components/
│   │   └── LessonShell.jsx           # Shared lesson layout & copyable code block
│   └── lessons/                      # 9 standalone, commented beginner lessons
│       ├── 01-ComponentsAndJsx.jsx
│       ├── 02-PropsDemo.jsx
│       ├── 03-StateDemo.jsx
│       ├── 04-EventsAndForms.jsx
│       ├── 05-ConditionalRendering.jsx
│       ├── 06-ListsAndKeys.jsx
│       ├── 07-LifecycleDemo.jsx
│       ├── 08-SharingState.jsx
│       └── 09-InterviewQuestions.jsx
└── package.json
```
