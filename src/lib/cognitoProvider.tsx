"use client";

import React from "react";
import { AuthProvider, AuthProviderProps } from "react-oidc-context";

type CognitoProviderProps = {
  children: React.ReactNode;
};

// Configuration Cognito avec endpoints manuels
const cognitoAuthConfig: AuthProviderProps = {
  authority: "https://auth.ech-ry.com", // ton domaine custom Cognito
  client_id: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
  redirect_uri: process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI!,
  post_logout_redirect_uri: process.env.NEXT_PUBLIC_COGNITO_LOGOUT_URI!,
  response_type: "code",
  scope: process.env.NEXT_PUBLIC_COGNITO_SCOPES! || "openid email profile",
  automaticSilentRenew: true,
  loadUserInfo: true,
  metadata: {
    authorization_endpoint: "https://auth.ech-ry.com/oauth2/authorize",
    token_endpoint: "https://auth.ech-ry.com/oauth2/token",
    userinfo_endpoint: "https://auth.ech-ry.com/oauth2/userInfo",
    end_session_endpoint: "https://auth.ech-ry.com/logout",
  },
  onSigninCallback: () => {
    // Nettoie l’URL après le callback Cognito
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

const CognitoProvider = ({ children }: CognitoProviderProps): JSX.Element => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};

export default CognitoProvider;
