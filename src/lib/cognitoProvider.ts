"use client";

import { AuthProvider } from "react-oidc-context";
import React, { ReactNode } from "react";

const cognitoAuthConfig = {
  authority: "https://cognito-idp.eu-west-3.amazonaws.com/eu-west-3_fiwiObcs8", // ton user pool
  client_id: "59mtaokatu9i8d3smkuec4m8ij",
  redirect_uri: "https://www.ech-ry.com", // ton URL de redirection après login
  response_type: "code",
  scope: "openid email profile", // scopes nécessaires
};

export const CognitoProvider = ({ children }: { children: ReactNode }) => {
  return <AuthProvider {...cognitoAuthConfig}>{children}</AuthProvider>;
};
