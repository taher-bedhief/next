"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { exchangeCodeForToken, createClientCookie } from "@/app/actions.client";
import { setAuthenticated, setCurrentUser } from "@/lib/features/auth/authSlice";
import jwtDecode from "jwt-decode"; // ✅ import par défaut

// Type des claims Cognito
type CognitoClaims = {
  sub: string;
  email?: string;
  name?: string;
  picture?: string;
};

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
        console.log("✅ Tokens reçus:", tokens);

        // ✅ Stocke le token dans un cookie
        createClientCookie("token", tokens.id_token);

        // ✅ Décodage du id_token
        const claims = jwtDecode(tokens.id_token) as CognitoClaims;
        console.log("✅ Claims décodés:", claims);

        // ✅ Mets à jour Redux avec toutes les infos
        dispatch(setAuthenticated(true));
        dispatch(setCurrentUser({
          id: claims.sub,
          email: claims.email ?? "",
          name: claims.name ?? "",
          picture: claims.picture,
        }));
        console.log("✅ Redux mis à jour avec:", {
          id: claims.sub,
          email: claims.email,
          name: claims.name,
        });

        // ✅ Redirige vers la page d’accueil
        router.replace("/");
      } catch (err) {
        console.error("❌ OAuth error:", err);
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
