import { useState, useEffect } from 'react';

export function RepoList({ username }) {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`)
      .then(res => res.json())
      .then(data => setRepos(Array.isArray(data) ? data : []));
  }, [username]);

  return (
    <div style={{ marginTop: '25px' }}>
      <h3 style={{ marginBottom: '15px', fontSize: '1.1rem' }}>📂 Projetos Recentes</h3>
      <div style={{ display: 'grid', gap: '10px' }}>
        {repos.map(repo => (
          <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" 
             style={{ background: 'rgba(56, 189, 248, 0.05)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', borderLeft: '4px solid var(--primary)' }}>
            <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{repo.name}</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{repo.language || 'JS'}</div>
          </a>
        ))}
      </div>
    </div>
  );
}