"use client";

import React from "react";
import { AuthProvider, AuthProviderProps } from "react-oidc-context";

// Définition des props attendues
type CognitoProviderProps = {
  children: React.ReactNode;
};

// Configuration Cognito avec variables d'environnement
const cognitoAuthConfig: AuthProviderProps = {
  authority: process.env.NEXT_PUBLIC_COGNITO_DOMAIN!,        // URL du user pool Cognito
  client_id: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,    // ID de l'app client
  redirect_uri: process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI!, // redirect après login
  response_type: "code",                                     // flow OAuth2 / OIDC
  scope: process.env.NEXT_PUBLIC_COGNITO_SCOPES!,           // scopes demandés
  automaticSilentRenew: true,                                // refresh automatique du token
  loadUserInfo: true,                                        // récupérer les infos utilisateur
  onSigninCallback: () => {
    // Nettoie l'URL après login
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

// Composant Provider
const CognitoProvider = ({ children }: CognitoProviderProps): JSX.Element => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};

export default CognitoProvider;
