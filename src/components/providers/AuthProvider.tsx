"use client";

import React, { useEffect } from "react";
import { AuthProvider as OIDCProvider, useAuth as useOIDCAuth } from "react-oidc-context";
import { useDispatch } from "react-redux";
import { setAuthenticated, setCurrentUser } from "@/lib/features/auth/authSlice";
import cognitoAuthConfig from "@/oidc-config";

/**
 * Fournit la logique Cognito / Google OAuth à toute l'application
 */
const CognitoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <OIDCProvider {...cognitoAuthConfig}>
      <AuthSync>{children}</AuthSync>
    </OIDCProvider>
  );
};

export default CognitoProvider;

/**
 * Synchronise l'état utilisateur Cognito avec Redux
 */
const AuthSync: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useDispatch();
  const auth = useOIDCAuth();

  useEffect(() => {
    if (auth.user) {
      // ✅ Mappe les infos utilisateur Cognito vers ton type Redux
      const mappedUser = {
        _id: auth.user.profile.sub, // identifiant unique Cognito
        name: auth.user.profile.name || "Unknown",
        email: auth.user.profile.email || "",
      };

      dispatch(setCurrentUser(mappedUser));
      dispatch(setAuthenticated(true));
      localStorage.setItem("currentUser", JSON.stringify(mappedUser));
    } else {
      dispatch(setCurrentUser(null));
      dispatch(setAuthenticated(false));
      localStorage.removeItem("currentUser");
    }
  }, [auth.user, dispatch]);

  return <>{children}</>;
};
