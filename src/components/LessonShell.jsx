import { useState } from 'react';

/**
 * CodeBlock — displays formatted JSX snippets with a one-click Copy button.
 */
export function CodeBlock({ filename, code }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be blocked in some contexts; fail silently.
    }
  }

  return (
    <div className="code-wrapper">
      <div className="code-toolbar">
        <span>{filename}</span>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/**
 * LessonShell — consistent structure for every beginner lesson:
 * header -> plain-English explanation -> interactive demo -> code -> takeaway
 */
export function LessonShell({
  step,
  totalSteps,
  title,
  summary,
  analogy,
  children,
  codeTitle,
  code,
  takeaway,
}) {
  return (
    <article className="lesson-stack">
      <header className="lesson-header">
        <p className="lesson-eyebrow">
          Lesson {step} of {totalSteps}
        </p>
        <h1 className="lesson-title">{title}</h1>
        <p className="lesson-summary">{summary}</p>
      </header>

      <div className="analogy-box">
        <strong>Think of it like this: </strong>
        {analogy}
      </div>

      {children}

      {code && <CodeBlock filename={codeTitle || 'Example.jsx'} code={code} />}

      <div className="takeaway-box">
        <strong>Key takeaway: </strong>
        {takeaway}
      </div>
    </article>
  );
}
