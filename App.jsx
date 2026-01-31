import { GithubProfile } from './components/GithubProfile';
import { Timer } from './components/Timer';
import { RepoList } from './components/RepoList';
import { TodoList } from './components/TodoList';

function App() {
  const USERNAME = "Rodrigo16000"; 

  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>DevPulse <span style={{color: 'var(--primary)'}}>🚀</span></h1>
        <p style={{ color: '#94a3b8' }}>Dashboard de Performance</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <GithubProfile username={USERNAME} />
          <RepoList username={USERNAME} />
        </aside>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <Timer />
          <TodoList />
        </section>
      </div>
    </main>
  );
}

export default App;