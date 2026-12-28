import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

const INTERVIEW_QUESTIONS = [
  {
    id: 'q1',
    category: 'Core',
    level: 'Beginner',
    question: 'What is React and how is it different from a full framework like Angular?',
    answer:
      'React is a JavaScript library focused solely on building user interfaces (the View layer). Unlike a full framework that ships with routing, forms, and HTTP tools built in, React lets you pick only the extra libraries you need (like React Router or TanStack Query).',
  },
  {
    id: 'q2',
    category: 'Core',
    level: 'Beginner',
    question: 'What is JSX? Can browsers read it directly?',
    answer:
      'JSX (JavaScript XML) is a syntax extension that lets you write HTML-like markup inside JavaScript. Browsers cannot read JSX directly — build tools like Vite (via SWC/Babel) transform JSX into plain React.createElement / jsx() calls before the browser runs it.',
  },
  {
    id: 'q3',
    category: 'Core',
    level: 'Beginner',
    question: 'What is the difference between Props and State?',
    answer:
      'Props are read-only inputs passed down from a parent component to a child (like function arguments). State is mutable data managed inside a component (like component memory). Changing state triggers a re-render; a child should never mutate the props it receives.',
  },
  {
    id: 'q4',
    category: 'Core',
    level: 'Beginner',
    question: 'Why does React require a unique "key" prop when rendering lists?',
    answer:
      'Keys help React identify which list items were added, changed, or removed across re-renders (reconciliation). Using stable unique IDs (like item.id) instead of array indexes prevents UI glitches and misplaced component state when lists are reordered or filtered.',
  },
  {
    id: 'q5',
    category: 'Core',
    level: 'Beginner',
    question: 'What is the Virtual DOM and how does reconciliation work?',
    answer:
      'The Virtual DOM is a lightweight JavaScript representation of the real DOM kept in memory. When state changes, React builds a new Virtual DOM tree, compares it with the previous one (diffing), and updates only the minimal parts that actually changed in the real DOM.',
  },
  {
    id: 'q6',
    category: 'Core',
    level: 'Beginner',
    question: 'What is the difference between a controlled and an uncontrolled component?',
    answer:
      'In a controlled component, React state is the single source of truth for the input value (value + onChange). In an uncontrolled component, the DOM manages the input value internally, and you read it when needed using a ref (useRef).',
  },
  {
    id: 'q7',
    category: 'Hooks & Lifecycle',
    level: 'Beginner',
    question: 'What are the three lifecycle phases of a React component?',
    answer:
      '1) Mount — the component is created and inserted into the DOM. 2) Update — the component re-renders when its state or props change. 3) Unmount — the component is removed from the DOM and any cleanup runs.',
  },
  {
    id: 'q8',
    category: 'Hooks & Lifecycle',
    level: 'Intermediate',
    question: 'How does the dependency array in useEffect work?',
    answer:
      'No array: runs after every render. Empty array ([]): runs once after Mount (and cleanup runs on Unmount). Array with values ([count]): runs after Mount and whenever any listed dependency changes.',
  },
  {
    id: 'q9',
    category: 'Hooks & Lifecycle',
    level: 'Intermediate',
    question: 'Why is the cleanup function in useEffect important?',
    answer:
      'Returning a cleanup function lets you cancel timers (clearInterval), abort network requests, or remove event listeners before the component unmounts or before the effect re-runs. Without it, apps can suffer memory leaks and unexpected duplicate behavior.',
  },
  {
    id: 'q10',
    category: 'Hooks & Lifecycle',
    level: 'Intermediate',
    question: 'What are the two main Rules of Hooks?',
    answer:
      '1) Only call Hooks at the top level of your function (never inside loops, conditions, or nested functions) so React keeps Hook order consistent across renders. 2) Only call Hooks from React function components or custom Hooks.',
  },
  {
    id: 'q11',
    category: 'Patterns',
    level: 'Beginner',
    question: 'What does "lifting state up" mean?',
    answer:
      'When two or more sibling components need to share or stay in sync with the same data, you move that state into their closest common parent component and pass the value and setter down to the children via props.',
  },
  {
    id: 'q12',
    category: 'Patterns',
    level: 'Intermediate',
    question: 'What is prop drilling and how can you avoid it?',
    answer:
      'Prop drilling happens when you pass data through several intermediate components that do not need it just to reach a deeply nested child. You can avoid it using component composition (children prop), React Context (useContext), or state libraries for larger apps.',
  },
  {
    id: 'q13',
    category: 'Performance',
    level: 'Intermediate',
    question: 'What is the difference between useMemo, useCallback, and React.memo?',
    answer:
      'useMemo caches a computed value between renders. useCallback caches a function reference between renders. React.memo wraps a component so it skips re-rendering if its props have not changed. Use them only when profiling shows a real performance bottleneck.',
  },
  {
    id: 'q14',
    category: 'Core',
    level: 'Intermediate',
    question: 'Why is state updating considered asynchronous/batched in React?',
    answer:
      'Calling setCount(count + 1) schedules a state update rather than mutating count immediately. React batches multiple updates together for better performance. When the next state depends on the previous state, use a functional updater: setCount((prev) => prev + 1).',
  },
  {
    id: 'q15',
    category: 'Core',
    level: 'Beginner',
    question: 'What is Vite, and why is it used with React?',
    answer:
      'Vite is a fast, framework-agnostic build tool and dev server (not part of React itself). It compiles JSX into browser-ready JavaScript, gives instant Hot Module Replacement during development, and bundles optimized assets for production builds.',
  },
];

const CATEGORIES = ['All', 'Core', 'Hooks & Lifecycle', 'Patterns', 'Performance'];

export default function InterviewQuestions({ totalSteps }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = INTERVIEW_QUESTIONS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const trimmed = query.trim().toLowerCase();
    const matchesQuery =
      !trimmed ||
      item.question.toLowerCase().includes(trimmed) ||
      item.answer.toLowerCase().includes(trimmed) ||
      item.category.toLowerCase().includes(trimmed);
    return matchesCategory && matchesQuery;
  });

  return (
    <LessonShell
      step={9}
      totalSteps={totalSteps}
      title="React Interview Questions"
      summary="Practice the most common beginner and intermediate React interview questions. Try answering each one in your own words first, then click the question to reveal the concise answer."
      analogy="Think of these like flashcards before a real conversation: if you can explain each concept in 2–3 plain sentences, you truly understand it."
      takeaway="Interviewers care less about memorized jargon and more about whether you understand one-way data flow, when components re-render, and how to clean up side effects."
    >
      <section className="card" aria-labelledby="interview-heading">
        <div className="card-header">
          <h2 id="interview-heading" className="card-title">
            Practice Q&amp;A ({filtered.length} of {INTERVIEW_QUESTIONS.length})
          </h2>
          <span className="card-badge">Click to reveal answer</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.1rem' }}>
          <div className="field">
            <label htmlFor="qa-search">Search questions</label>
            <input
              id="qa-search"
              type="search"
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. lifecycle, key, Vite, prop drilling..."
            />
          </div>

          <div className="btn-row" role="group" aria-label="Filter questions by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${category === cat ? 'btn-primary' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            No questions match &ldquo;{query}&rdquo;. Try clearing your search or switching category.
          </p>
        ) : (
          <div className="qa-list">
            {filtered.map((item, idx) => (
              <details key={item.id} className="qa-item">
                <summary className="qa-summary">
                  <span className="qa-question">
                    <span className="qa-num">{idx + 1}.</span> {item.question}
                  </span>
                  <span className="qa-meta">
                    <span className="pill pill-info">{item.category}</span>
                    <span
                      className={`pill ${
                        item.level === 'Beginner' ? 'pill-success' : 'pill-warning'
                      }`}
                    >
                      {item.level}
                    </span>
                  </span>
                </summary>
                <p className="qa-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        )}
      </section>
    </LessonShell>
  );
}
