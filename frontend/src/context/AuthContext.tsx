import { createContext, useContext, useEffect, useState } from "react";
import * as ApiClient from "../services/ApiClient.ts";
import type { User } from "../types/User";
import { notify } from "../utils/notify";

const TOKEN_KEY = "token";
const USER_KEY = "user";

interface AuthContextType {
  user: User | null;
  token: string | null;
  // true dok se spremljeni token provjerava preko GET /me
  loading: boolean;
  // true nakon odjave zbog isteklog tokena (prikazuje poruku na prijavi)
  sessionExpired: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function readSavedUser(): User | null {
  const saved = localStorage.getItem(USER_KEY);
  if (!saved) return null;
  try {
    return JSON.parse(saved) as User;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Početno stanje odmah iz localStoragea (bez setState u efektu)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(readSavedUser);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem(TOKEN_KEY)),
  );
  const [sessionExpired, setSessionExpired] = useState(false);

  function saveSession({ token, user }: ApiClient.AuthResponse) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    setToken(token);
    setUser(user);
    setSessionExpired(false);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
    setSessionExpired(false);
  }

  // Istekao token na bilo kojem zahtjevu (ApiClient javlja događajem):
  // odjava i poruka, da korisnik ne ostane "prijavljen" s mrtvim tokenom
  useEffect(() => {
    function handleExpired() {
      if (!localStorage.getItem(TOKEN_KEY)) return;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setToken(null);
      setUser(null);
      setSessionExpired(true);
      notify.info("Sesija je istekla", "Prijavite se ponovno.");
    }

    window.addEventListener(ApiClient.SESSION_EXPIRED_EVENT, handleExpired);
    return () =>
      window.removeEventListener(
        ApiClient.SESSION_EXPIRED_EVENT,
        handleExpired,
      );
  }, []);

  // Pri pokretanju provjeri je li spremljeni token još valjan (401 → odjava)
  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (!savedToken) return;

    let ignore = false;
    ApiClient.sendMeRequest(savedToken)
      .then((me) => {
        if (ignore) return;
        localStorage.setItem(USER_KEY, JSON.stringify(me));
        setUser(me);
      })
      .catch(() => {
        // Neispravan ili istekao token odjavljuje kroz SESSION_EXPIRED_EVENT
        // (gore); pad mreže zadržava sesiju, pa ovdje nema što raditi.
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Greške (npr. 401 "Neispravna e-pošta ili lozinka") prosljeđuju se stranici
  async function login(email: string, password: string) {
    saveSession(await ApiClient.sendLoginRequest(email, password));
  }

  async function register(name: string, email: string, password: string) {
    saveSession(await ApiClient.sendRegisterRequest(name, email, password));
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        sessionExpired,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth se mora koristiti unutar AuthProvidera");
  return ctx;
}
