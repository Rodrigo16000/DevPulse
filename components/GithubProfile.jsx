import { useState, useEffect } from 'react';

export function GithubProfile({ username }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then(res => res.json())
      .then(result => setData(result));
  }, [username]);

  if (!data) return <div style={{color: '#94a3b8'}}>Carregando perfil...</div>;

  return (
    <div style={{ background: 'var(--card)', padding: '25px', borderRadius: '12px', border: '1px solid var(--border)', textAlign: 'center' }}>
      <img src={data.avatar_url} alt={data.name} style={{ width: '100px', borderRadius: '50%', border: '3px solid var(--primary)' }} />
      <h2 style={{ fontSize: '1.5rem', margin: '10px 0' }}>{data.name}</h2>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{data.bio}</p>
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '15px', fontSize: '0.85rem' }}>
        <span>📁 <strong>{data.public_repos}</strong> Repos</span>
        <span>👥 <strong>{data.followers}</strong> Seguidores</span>
      </div>
    </div>
  );
}