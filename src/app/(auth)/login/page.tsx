import React from "react";
import Logo from "@/assets/Logo";
// Import nommé car LoginForm n'a pas de default export
import { LoginForm } from "@/components/forms/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="max-w-xl px-default mx-auto pt-12 pb-20">
      {/* Logo et description */}
      <div className="flex text-center flex-col items-center">
        <Logo />
        <p className="my-3">Login with your email & password</p>
      </div>

      {/* Formulaire de login */}
      <LoginForm />

      {/* Séparateur */}
      <div className="flex-1 h-0.5 bg-muted my-6"></div>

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
