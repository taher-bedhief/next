// src/app/login/page.tsx
"use client";

import React from "react";
import Logo from "@/assets/Logo";
import { LoginForm } from "@/components/forms/LoginForm";
import Link from "next/link";

// Empêche la génération statique de la page
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <div className="max-w-xl px-default mx-auto pt-12 pb-20">
      <div className="flex flex-col items-center text-center">
        <Logo />
        <p className="my-3">Login with your email & password</p>
      </div>

      {/* Formulaire login classique */}
      <LoginForm />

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
