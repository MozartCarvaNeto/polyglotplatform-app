import React, { useState, useEffect } from 'react';
import { auth } from './firebase/config';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

// COMPONENTES
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Profile from './components/Profile';
import Friends from './components/Friends';
import Blog from './components/Blog';
import Quizzes from './components/Quizzes';
import MiniGames from './components/MiniGames';
import ConversationClub from './components/ConversationClub';
import Communities from './components/Communities';

import './App.css';

function App() {
  const [currentTab, setCurrentTab] = useState('feed');
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [firebaseError, setFirebaseError] = useState(null);

  useEffect(() => {
    console.log('🚀 Iniciando App...');
    
    try {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log('🔥 Estado do Firebase:', user ? 'Usuário logado' : 'Sem usuário');
        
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
          setFirebaseError(null);
        } else {
          console.log('🔐 Tentando login anônimo...');
          signInAnonymously(auth).catch(err => {
            console.error('❌ Erro no login anônimo:', err);
            setFirebaseError('Erro de autenticação Firebase');
            // Criar usuário mock como fallback
            setUser({
              uid: 'mock-user-' + Date.now(),
              displayName: 'Usuário Demo',
              isAnonymous: true
            });
          });
        }
      });

      return () => unsubscribe();
    } catch (err) {
      console.error('❌ Erro crítico no Firebase:', err);
      setFirebaseError('Firebase não configurado');
      // Criar usuário mock como fallback
      setUser({
        uid: 'mock-user-' + Date.now(),
        displayName: 'Usuário Demo',
        isAnonymous: true
      });
    }
  }, []);

  const renderContent = () => {
    try {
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
    } catch (err) {
      console.error('❌ Erro ao renderizar conteúdo:', err);
      return (
        <div style={{padding: '20px', textAlign: 'center'}}>
          <h2>Erro no Componente</h2>
          <p>{err.message}</p>
        </div>
      );
    }
  };

  if (!user) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        flexDirection: 'column'
      }}>
        <h2>🚀 Polyglot Platform</h2>
        <p>Carregando...</p>
        {firebaseError && (
          <p style={{color: 'orange', marginTop: '10px'}}>
            Modo demo: {firebaseError}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <Header user={user} />
      {firebaseError && (
        <div style={{
          backgroundColor: '#FFF3CD',
          color: '#856404',
          padding: '10px',
          textAlign: 'center',
          borderBottom: '1px solid #FFEEBA'
        }}>
          ⚠️ {firebaseError} - Modo demonstração
        </div>
      )}
      <div className="app-body">
        <Sidebar 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab}
          isAdmin={isAdmin}
          user={user}
        />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;