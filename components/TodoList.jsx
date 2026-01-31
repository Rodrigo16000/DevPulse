import { useState, useEffect } from 'react';

export function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('devpulse_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('devpulse_tasks', JSON.stringify(todos));
  }, [todos]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  return (
    <div style={{ background: 'var(--card)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border)' }}>
      <h3 style={{ marginBottom: '15px', fontSize: '0.9rem', color: '#94a3b8' }}>📝 TASKS DO DIA</h3>
      <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Nova tarefa..." 
               style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid var(--border)', background: '#0f172a', color: 'white' }} />
        <button type="submit" style={{ padding: '8px 15px', background: 'var(--primary)', borderRadius: '6px', fontWeight: 'bold' }}>+</button>
      </form>
      <ul style={{ listStyle: 'none' }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #334155' }}>
            <span onClick={() => setTodos(todos.map(t => t.id === todo.id ? {...t, completed: !t.completed} : t))}
                  style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#64748b' : '#f8fafc', cursor: 'pointer' }}>
              {todo.text}
            </span>
            <button onClick={() => setTodos(todos.filter(t => t.id !== todo.id))} style={{ background: 'transparent', color: 'var(--danger)' }}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}