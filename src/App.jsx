import { useEffect, useState } from 'react';
import ComponentsAndJsx from './lessons/01-ComponentsAndJsx';
import PropsDemo from './lessons/02-PropsDemo';
import StateDemo from './lessons/03-StateDemo';
import EventsAndForms from './lessons/04-EventsAndForms';
import ConditionalRendering from './lessons/05-ConditionalRendering';
import ListsAndKeys from './lessons/06-ListsAndKeys';
import LifecycleDemo from './lessons/07-LifecycleDemo';
import SharingState from './lessons/08-SharingState';
import InterviewQuestions from './lessons/09-InterviewQuestions';

const LESSONS = [
  { id: 'components-jsx', title: 'Components & JSX', meta: 'Building blocks', Component: ComponentsAndJsx },
  { id: 'props', title: 'Props', meta: 'Passing data down', Component: PropsDemo },
  { id: 'state', title: 'State (useState)', meta: 'Component memory', Component: StateDemo },
  { id: 'events-forms', title: 'Events & Forms', meta: 'User interaction', Component: EventsAndForms },
  { id: 'conditionals', title: 'Conditional UI', meta: 'Show & hide logic', Component: ConditionalRendering },
  { id: 'lists-keys', title: 'Lists & Keys', meta: 'Dynamic collections', Component: ListsAndKeys },
  { id: 'lifecycle', title: 'Lifecycle (useEffect)', meta: 'Mount, update, unmount', Component: LifecycleDemo },
  { id: 'sharing-state', title: 'Sharing State', meta: 'Lifting up & Context', Component: SharingState },
  { id: 'interview-qa', title: 'Interview Q&A', meta: '15 practice questions', Component: InterviewQuestions },
];

function ReactAtomIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visited, setVisited] = useState(() => new Set([LESSONS[0].id]));

  const currentLesson = LESSONS[activeIndex];
  const ActiveComponent = currentLesson.Component;
  const progressPercent = Math.round((visited.size / LESSONS.length) * 100);

  function goToLesson(index) {
    const safeIndex = Math.max(0, Math.min(LESSONS.length - 1, index));
    setActiveIndex(safeIndex);
    setVisited((prev) => {
      const next = new Set(prev);
      next.add(LESSONS[safeIndex].id);
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    document.title = `${currentLesson.title} — Learn React Basics`;
  }, [currentLesson.title]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to lesson content
      </a>

      <div className="app-shell">
        <aside className="sidebar" aria-label="Course navigation">
          <div className="brand">
            <div className="brand-mark">
              <ReactAtomIcon />
            </div>
            <div>
              <p className="brand-title">React Basics Guide</p>
              <p className="brand-subtitle">Hands-on beginner tour</p>
            </div>
          </div>

          <div className="progress-box" aria-label="Learning progress">
            <div className="progress-header">
              <span>Progress</span>
              <span>
                {visited.size} / {LESSONS.length} ({progressPercent}%)
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <nav className="lesson-nav" aria-label="Lessons">
            <p className="nav-section-label">Core Concepts</p>
            {LESSONS.map((lesson, index) => {
              const isCurrent = index === activeIndex;
              const isVisited = visited.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  className={`nav-item ${isVisited ? 'visited' : ''}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => goToLesson(index)}
                >
                  <span className="nav-step" aria-hidden="true">
                    {isVisited && !isCurrent ? '✓' : index + 1}
                  </span>
                  <span className="nav-text">
                    <span>{lesson.title}</span>
                    <span className="nav-meta">{lesson.meta}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <footer className="sidebar-footer">
            Tip: Open any file inside <code className="inline-code">src/lessons/</code> to read the real React code behind each demo.
          </footer>
        </aside>

        <main id="main-content" className="main-content">
          <ActiveComponent totalSteps={LESSONS.length} />

          <nav className="lesson-footer" aria-label="Lesson pagination">
            <button
              type="button"
              className="btn"
              onClick={() => goToLesson(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ← Previous
            </button>

            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {activeIndex + 1} of {LESSONS.length}
            </span>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => goToLesson(activeIndex + 1)}
              disabled={activeIndex === LESSONS.length - 1}
            >
              Next lesson →
            </button>
          </nav>
        </main>
      </div>
    </>
  );
}
