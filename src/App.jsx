// DENTRO DE src/App.jsx

import React, { useState, useEffect } from 'react';
import { auth } from './firebase/config';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

// COMPONENTES - ADICIONE ESTES IMPORTS
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Profile from './components/Profile';
import Friends from './components/Friends'; // <-- Faltando
import Blog from './components/Blog'; // <-- Faltando
import Quizzes from './components/Quizzes'; // <-- Faltando
import MiniGames from './components/MiniGames'; // <-- Faltando
import ConversationClub from './components/ConversationClub'; // <-- Faltando
import Communities from './components/Communities'; // <-- Faltando
// Se tiver o CreateAd e AdminPanel, importe-os também
// import CreateAd from './components/CreateAd';
// import AdminPanel from './components/AdminPanel';

import './App.css';

function App() {
  const [currentTab, setCurrentTab] = useState('feed');
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || `User-${user.uid.substring(0, 5)}`,
          isAnonymous: user.isAnonymous
        });
        
        // Verificar se é admin
        const adminEmails = import.meta.env.VITE_ADMIN_EMAILS?.split(',') || [];
        setIsAdmin(adminEmails.includes(user.email));
      } else {
        // Login anônimo
        signInAnonymously(auth);
      }
    });

    return () => unsubscribe();
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'feed': return <Feed user={user} />;
      case 'profile': return <Profile user={user} />;
      case 'friends': return <Friends user={user} />;
      case 'blog': return <Blog user={user} />;
      case 'quizzes': return <Quizzes user={user} />;
      case 'minigames': return <MiniGames user={user} />;
      case 'conversation-club': return <ConversationClub user={user} />;
      case 'communities': return <Communities user={user} />;
      default: return <Feed user={user} />;
    }
  };

  return (
    <div className="app">
      <Header user={user} />
      <div className="app-body">
        <Sidebar 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab}
          isAdmin={isAdmin}
        />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;