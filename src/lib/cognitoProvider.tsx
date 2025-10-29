"use client";

import React from "react";
import { AuthProvider, AuthProviderProps } from "react-oidc-context";

// Définition des props attendues
type CognitoProviderProps = {
  children: React.ReactNode;
};

// Configuration Cognito
const cognitoAuthConfig: AuthProviderProps = {
  authority: "https://cognito-idp.eu-west-3.amazonaws.com/eu-west-3_fiwiObcs8",
  client_id: "59mtaokatu9i8d3smkuec4m8ij",
  redirect_uri: "https://www.ech-ry.com",
  response_type: "code",
  scope: "openid email profile",
  automaticSilentRenew: true,
  loadUserInfo: true,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

// Composant Provider
const CognitoProvider = ({ children }: CognitoProviderProps): JSX.Element => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};

export default CognitoProvider;
