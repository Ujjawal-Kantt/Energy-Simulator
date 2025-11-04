import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { LeaderboardPage } from './components/LeaderboardPage';

type Page = 'landing' | 'dashboard' | 'leaderboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onStart={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard onShowLeaderboard={() => setCurrentPage('leaderboard')} />
      )}

      {currentPage === 'leaderboard' && (
        <LeaderboardPage onBack={() => setCurrentPage('dashboard')} />
      )}
    </>
  );
}

export default App;
