import { useState } from 'react';
import { LessonShell } from '../components/LessonShell';

const INITIAL_TOPICS = [
  { id: 't-1', text: 'Understand Components & JSX', done: true },
  { id: 't-2', text: 'Pass data down with Props', done: true },
  { id: 't-3', text: 'Manage memory with useState', done: false },
  { id: 't-4', text: 'Handle side effects with useEffect', done: false },
];

const SAMPLE_CODE = `function TopicList({ items }) {
  return (
    <ul>
      {/* Always give each rendered item a stable, unique "key" prop */}
      {items.map((item) => (
        <li key={item.id}>
          {item.text}
        </li>
      ))}
    </ul>
  );
}`;

export default function ListsAndKeys({ totalSteps }) {
  const [topics, setTopics] = useState(INITIAL_TOPICS);
  const [newTopic, setNewTopic] = useState('');
  const [filter, setFilter] = useState('all');

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = newTopic.trim();
    if (!trimmed) return;
    const nextItem = {
      id: `t-${Date.now().toString(36)}`,
      text: trimmed,
      done: false,
    };
    setTopics((prev) => [...prev, nextItem]);
    setNewTopic('');
  }

  function handleToggle(id) {
    setTopics((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  function handleRemove(id) {
    setTopics((prev) => prev.filter((item) => item.id !== id));
  }

  const visibleTopics = topics.filter((item) => {
    if (filter === 'todo') return !item.done;
    if (filter === 'done') return item.done;
    return true;
  });

  return (
    <LessonShell
      step={6}
      totalSteps={totalSteps}
      title="Lists & Keys"
      summary="To display a collection of items, React uses JavaScript's .map() method to turn an array of data into an array of JSX elements. Every item needs a unique key prop."
      analogy="Think of keys like student roll numbers in a classroom. If two students switch seats, the teacher still knows who is who by their roll number — not just by their seat position!"
      codeTitle="src/lessons/06-ListsAndKeys.jsx"
      code={SAMPLE_CODE}
      takeaway="Always use a stable unique ID as the key prop (like item.id). Avoid using the array index when items can be added, removed, or reordered."
    >
      <section className="card" aria-labelledby="demo-6-heading">
        <div className="card-header">
          <h2 id="demo-6-heading" className="card-title">
            Try it: Add, complete, filter, and remove topics
          </h2>
          <span className="card-badge">.map() + key</span>
        </div>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.55rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <label htmlFor="new-topic-input" className="skip-link" style={{ position: 'static', display: 'none' }}>
            New topic
          </label>
          <input
            id="new-topic-input"
            type="text"
            className="input"
            style={{ flex: '1 1 220px' }}
            value={newTopic}
            onChange={(e) => setNewTopic(e.target.value)}
            placeholder="Add a React topic to learn..."
            aria-label="New React topic"
          />
          <button type="submit" className="btn btn-primary">
            Add topic
          </button>
        </form>

        <div className="btn-row" style={{ marginBottom: '0.9rem' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
            Filter:
          </span>
          {['all', 'todo', 'done'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`btn btn-sm ${filter === mode ? 'btn-primary' : ''}`}
              onClick={() => setFilter(mode)}
            >
              {mode === 'all' ? `All (${topics.length})` : mode === 'todo' ? 'To do' : 'Done'}
            </button>
          ))}
        </div>

        {visibleTopics.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No topics match this filter. Try adding one above!
          </p>
        ) : (
          <ul className="task-list">
            {visibleTopics.map((item) => (
              <li key={item.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => handleToggle(item.id)}
                  />
                  <span className={item.done ? 'task-done' : ''}>{item.text}</span>
                </label>
                <span className="key-tag">key=&quot;{item.id}&quot;</span>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.text}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </LessonShell>
  );
}
