"use client";

import { AuthProvider } from "react-oidc-context";
import React, { ReactNode } from "react";

interface CognitoProviderProps {
  children: ReactNode;
}

// Configuration pour ton User Pool Cognito
const cognitoAuthConfig = {
  authority: "https://cognito-idp.eu-west-3.amazonaws.com/eu-west-3_fiwiObcs8", // URL du User Pool
  clientId: "59mtaokatu9i8d3smkuec4m8ij", // clientId de l'application
  redirectUri: "https://www.ech-ry.com", // URL de redirection après login
  responseType: "code", // flow Authorization Code
  scope: "openid email profile", // scopes nécessaires
  automaticSilentRenew: true, // permet le renouvellement automatique du token
  loadUserInfo: true, // charge automatiquement le profil utilisateur après login
};

export const CognitoProvider = ({ children }: CognitoProviderProps) => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};
