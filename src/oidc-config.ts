// src/oidc-config.ts
import { AuthProviderProps } from "react-oidc-context";

// Configuration Cognito / Google OAuth
const cognitoAuthConfig: AuthProviderProps = {
  authority: process.env.NEXT_PUBLIC_COGNITO_DOMAIN!,      // Domaine Cognito
  client_id: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,   // Client ID
  redirect_uri: process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI!, // URI de redirection
  response_type: "code",                                    // Flow OAuth2
  scope: process.env.NEXT_PUBLIC_COGNITO_SCOPES!,          // Scopes: openid email profile
};

export default cognitoAuthConfig;
