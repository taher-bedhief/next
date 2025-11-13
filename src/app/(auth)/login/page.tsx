// src/app/login/page.tsx
"use client"; // nécessaire si tu as des hooks ou événements côté client

import React from "react";
import Logo from "@/assets/Logo";
import { LoginForm } from "@/components/forms/LoginForm";
import Link from "next/link";

// Empêche la génération statique de la page
export const dynamic = "force-dynamic";

export default function LoginPage() {
  // Redirection vers Cognito Hosted UI pour Google OAuth
  const handleGoogleLogin = () => {
    const clientId = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID;
    const domain = process.env.NEXT_PUBLIC_COGNITO_DOMAIN;
    const redirectUri = process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI;
    const scope = encodeURIComponent("openid email profile");
    const responseType = "code";

    if (!clientId || !domain || !redirectUri) {
      console.error("Les variables d'environnement Cognito sont manquantes");
      return;
    }

    // ✅ Changement important : utiliser /oauth2/authorize
    const loginUrl = `${domain}/oauth2/authorize?client_id=${clientId}&response_type=${responseType}&scope=${scope}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}`;

    window.location.href = loginUrl;
  };

  return (
    <div className="max-w-xl px-default mx-auto pt-12 pb-20">
      <div className="flex flex-col items-center text-center">
        <Logo />
        <p className="my-3">Login with your email & password</p>
      </div>

      {/* Formulaire login classique */}
      <LoginForm />

      {/* Bouton OAuth Google */}
      <div className="flex justify-center mt-6">
        <button
          onClick={handleGoogleLogin}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Sign in with Google
        </button>
      </div>

      {/* Ligne de séparation */}
      <div className="my-6 h-0.5 bg-muted flex-1"></div>

      {/* Lien vers l'inscription */}
      <p className="text-center">
        Don&apos;t have any account?{" "}
        <Link href="/register" className="text-primary hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
