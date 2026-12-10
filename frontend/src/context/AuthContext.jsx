import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import {
  DEMO_ADMIN_USER,
  DEMO_CREDENTIALS,
  DEMO_SESSION_KEY,
  IS_DEMO_MODE_ENABLED,
} from '../utils/demoData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('marketpulse_token'));
  const [user, setUser] = useState(() => {
    if (
      IS_DEMO_MODE_ENABLED &&
      !localStorage.getItem('marketpulse_token') &&
      localStorage.getItem(DEMO_SESSION_KEY) === 'true'
    ) {
      return DEMO_ADMIN_USER;
    }
    return null;
  });
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('marketpulse_token')));

  useEffect(() => {
    const restoreSession = async () => {
      // Clear any leftover demo flag when demo mode is disabled or in production
      if (!IS_DEMO_MODE_ENABLED) {
        localStorage.removeItem(DEMO_SESSION_KEY);
      }

      // Restore local-only demo session if enabled and no real JWT is present
      if (
        !token &&
        IS_DEMO_MODE_ENABLED &&
        localStorage.getItem(DEMO_SESSION_KEY) === 'true'
      ) {
        setUser(DEMO_ADMIN_USER);
        setLoading(false);
        return;
      }

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await authService.getProfile();
        setUser(res.user);
      } catch {
        localStorage.removeItem('marketpulse_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, [token]);

  const saveSession = (nextToken, nextUser) => {
    localStorage.removeItem(DEMO_SESSION_KEY);
    localStorage.setItem('marketpulse_token', nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = async (credentials) => {
    const email = credentials.email?.trim().toLowerCase();
    const password = credentials.password;

    if (
      IS_DEMO_MODE_ENABLED &&
      email === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      localStorage.removeItem('marketpulse_token');
      localStorage.setItem(DEMO_SESSION_KEY, 'true');
      setToken(null);
      setUser(DEMO_ADMIN_USER);
      return { success: true, user: DEMO_ADMIN_USER, isDemo: true };
    }

    const res = await authService.login(credentials);
    saveSession(res.token, res.user);
    return res;
  };

  const demoLogin = async () => {
    if (!IS_DEMO_MODE_ENABLED) {
      throw new Error('Demo mode is disabled.');
    }
    return login(DEMO_CREDENTIALS);
  };

  const register = async (payload) => {
    const res = await authService.register(payload);
    saveSession(res.token, res.user);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('marketpulse_token');
    localStorage.removeItem(DEMO_SESSION_KEY);
    setToken(null);
    setUser(null);
  };

  const updateStoredUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const isAuthenticated = Boolean(
    user && (token || (IS_DEMO_MODE_ENABLED && user.isDemo))
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        login,
        demoLogin,
        register,
        logout,
        updateStoredUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
