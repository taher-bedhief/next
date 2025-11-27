"use client";
import { useAuth } from "react-oidc-context";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CallbackPage() {
  const auth = useAuth();
  const router = useRouter();

  // Dès que l'utilisateur est authentifié, on le redirige
  useEffect(() => {
    if (auth.isAuthenticated) {
      router.push("http://localhost:3000/"); // redirige vers l'accueil
    }
  }, [auth.isAuthenticated, router]);

  if (auth.isLoading) return <p>Connexion en cours...</p>;
  if (auth.error) return <p>Erreur: {auth.error.message}</p>;

  return <p>Authentifié, redirection...</p>;
}
