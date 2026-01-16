"use client";

import { useEffect, useState } from "react";

type User = {
  email?: string;
  name?: string;
  sub?: string;
  picture?: string;
};

type Session = {
  authenticated: boolean;
  user: User | null;
};

export function useSession() {
  const [session, setSession] = useState<Session>({
    authenticated: false,
    user: null,
  });
  const [loading, setLoading] = useState(true);

  // ✅ Fonction réutilisable pour recharger la session
  async function refreshSession() {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`API /auth/me failed: ${res.status}`);
      }
      const data = await res.json();

      if (data.authenticated) {
        setSession({
          authenticated: true,
          user: {
            email: data.user?.email ?? undefined,
            name: data.user?.name ?? undefined,
            sub: data.user?.sub ?? undefined,
            picture: data.user?.picture ?? undefined,
          },
        });
      } else {
        setSession({ authenticated: false, user: null });
      }
    } catch (err) {
      console.error("useSession error:", err);
      setSession({ authenticated: false, user: null });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshSession();
  }, []);

  return { session, loading, refreshSession };
}
