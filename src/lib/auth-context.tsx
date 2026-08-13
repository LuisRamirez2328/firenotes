"use client";

import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { auth, isDemoMode } from "./firebase";
import { demoEnsureUser, demoGetUser, demoSignOut } from "./demo-store";
import type { AppUser } from "./types";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  isDemo: boolean;
  signInWithGoogle: () => Promise<void>;
  signInDemo: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toAppUser(u: User): AppUser {
  return {
    uid: u.uid,
    displayName: u.displayName ?? "Anonymous",
    email: u.email ?? "",
    photoURL: u.photoURL ?? "",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => (isDemoMode ? demoGetUser() : null));
  const [loading, setLoading] = useState(() => !isDemoMode);

  useEffect(() => {
    if (isDemoMode) return;
    const unsubscribe = onAuthStateChanged(auth!, (u) => {
      setUser(u ? toAppUser(u) : null);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function signInWithGoogle(): Promise<void> {
    if (isDemoMode || !auth) return;
    await signInWithPopup(auth, new GoogleAuthProvider());
  }

  async function signInDemo(): Promise<void> {
    if (!isDemoMode) return;
    setUser(demoEnsureUser());
  }

  async function signOut(): Promise<void> {
    if (isDemoMode) {
      demoSignOut();
      setUser(null);
      return;
    }
    if (auth) await firebaseSignOut(auth);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, isDemo: isDemoMode, signInWithGoogle, signInDemo, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}
