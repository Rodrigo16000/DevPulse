import { useState, useEffect } from 'react';

export function Timer() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0) {
      clearInterval(interval);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (s) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <div style={{ background: 'var(--card)', padding: '25px', borderRadius: '12px', border: '1px solid var(--border)', textAlign: 'center' }}>
      <h3 style={{ color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px' }}>⏱️ FOCUS TIMER</h3>
      <div style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: '10px 0', color: 'var(--primary)' }}>
        {formatTime(seconds)}
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => setIsActive(!isActive)} style={{ padding: '10px 20px', background: 'var(--primary)', color: '#0f172a', borderRadius: '6px', fontWeight: 'bold' }}>
          {isActive ? 'Pausar' : 'Focar'}
        </button>
        <button onClick={() => {setSeconds(25*60); setIsActive(false);}} style={{ padding: '10px 20px', background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '6px' }}>
          Reset
        </button>
      </div>
    </div>
  );
}