"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { exchangeCodeForToken, getEmailFromIdToken, createClientCookie } from "@/app/actions.client";
import { setAuthenticated, setCurrentUser } from "@/lib/features/auth/authSlice";

export default function OAuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) return;

    const handleOAuth = async () => {
      try {
        // ✅ Échange le code contre un token Cognito
        const tokens = await exchangeCodeForToken(code);

        // ✅ Stocke le token dans un cookie
        createClientCookie("token", tokens.id_token);

        // ✅ Récupère l’email depuis l’id_token
        const email = getEmailFromIdToken(tokens.id_token) ?? "";

        // ✅ Mets à jour Redux
        dispatch(setAuthenticated(true));
        dispatch(setCurrentUser({ email }));

        // ✅ Redirige vers la page d’accueil
        router.replace("/");
      } catch (err) {
        console.error("OAuth error:", err);
      }
    };

    handleOAuth();
  }, [searchParams, router, dispatch]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-lg font-medium">Authenticating with Cognito...</p>
    </div>
  );
}
