import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getUserLogged, login as apiLogin, register as apiRegister } from '../api';
import { deleteAccessToken, getAccessToken, putAccessToken } from '../utils/token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function bootstrapAuth() {
      try {
        const token = getAccessToken();
        if (!token) return;
        const user = await getUserLogged();
        setAuthedUser(user);
      } catch {
        deleteAccessToken();
        setAuthedUser(null);
      } finally {
        setInitializing(false);
      }
    }

    bootstrapAuth();
  }, []);

  async function login({ email, password }) {
    const accessToken = await apiLogin({ email, password });
    putAccessToken(accessToken);
    const user = await getUserLogged();
    setAuthedUser(user);
  }

  async function register(payload) {
    await apiRegister(payload);
  }

  function logout() {
    deleteAccessToken();
    setAuthedUser(null);
  }

  const value = useMemo(
    () => ({
      authedUser,
      initializing,
      isAuthenticated: Boolean(authedUser),
      login,
      register,
      logout,
    }),
    [authedUser, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}