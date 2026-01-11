"use client";

import React from "react";
import { AuthProvider, AuthProviderProps } from "react-oidc-context";

type CognitoProviderProps = {
  children: React.ReactNode;
};

const cognitoAuthConfig: AuthProviderProps = {
  authority: "https://cognito-idp.eu-west-3.amazonaws.com/eu-west-3_fiwiObcs8", // 👉 User Pool issuer
  client_id: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
  redirect_uri: process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI!, // 👉 https://www.ech-ry.com
  post_logout_redirect_uri: process.env.NEXT_PUBLIC_COGNITO_LOGOUT_URI!, // 👉 https://www.ech-ry.com
  response_type: "code",
  scope: process.env.NEXT_PUBLIC_COGNITO_SCOPES! || "openid email profile",
  automaticSilentRenew: true,
  loadUserInfo: true,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

const CognitoProvider = ({ children }: CognitoProviderProps): JSX.Element => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};

export default CognitoProvider;
