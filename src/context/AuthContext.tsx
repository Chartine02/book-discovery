import { createContext, useState } from "react";

interface AuthState {
  token: string | null;
  username: string | null;
  userId: number | null;
}

interface AuthContextValue extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  authError: string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "auth";

const loadAuth = (): AuthState => {
  try {
    return (
      JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") ?? {
        token: null,
        username: null,
        userId: null,
      }
    );
  } catch {
    return { token: null, username: null, userId: null };
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>(loadAuth);
  const [authError, setAuthError] = useState<string | null>(null);

  const persist = (state: AuthState) => {
    setAuth(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  };

  const callAuth = async (path: string, username: string, password: string, email?: string) => {
    setAuthError(null);
    const res = await fetch(`http://localhost:8080/api/auth/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, ...(email ? { email } : {}) }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({})) as { message?: string };
      throw new Error(body.message ?? "Something went wrong");
    }
    const data = await res.json() as { token: string; username: string; userId: number };
    persist({ token: data.token, username: data.username, userId: data.userId });
  };

  const login = async (username: string, password: string) => {
    try {
      await callAuth("login", username, password);
    } catch (e) {
      setAuthError((e as Error).message);
      throw e;
    }
  };

  const register = async (username: string, email: string, password: string) => {
    try {
      await callAuth("register", username, password, email);
    } catch (e) {
      setAuthError((e as Error).message);
      throw e;
    }
  };

  const logout = () => {
    persist({ token: null, username: null, userId: null });
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, register, logout, authError }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
