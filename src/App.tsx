import { useState } from 'react';
import HomePage from './components/HomePage';
import GetStartedForm from './components/GetStartedForm';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'form'>('home');

  return (
    <>
      {currentPage === 'home' && (
        <HomePage onGetStarted={() => setCurrentPage('form')} />
      )}
      {currentPage === 'form' && (
        <GetStartedForm onBack={() => setCurrentPage('home')} />
      )}
    </>
  );
}

export default App;
