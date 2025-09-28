import { useState, useEffect } from 'react';
import { auth } from '../firebase/config';
import { onAuthStateChanged, signInAnonymously, signInWithCustomToken } from 'firebase/auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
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
        // Tentar autenticação anônima
        try {
          await signInAnonymously(auth);
        } catch (error) {
          console.error("Erro de autenticação:", error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, isAdmin, loading };
};