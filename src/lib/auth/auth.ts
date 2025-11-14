// src/lib/auth/auth.ts

export type User = {
  id: string;
  name: string;
  email: string;
  picture?: string;
};

// URL Cognito Hosted UI
const COGNITO_DOMAIN = "https://eu-west-3fiwiobcs8.auth.eu-west-3.amazoncognito.com";
const CLIENT_ID = "59mtaokatu9i8d3smkuec4m8ij";
const REDIRECT_URI = "https://www.ech-ry.com";

export const loginWithCognito = () => {
  const url = `${COGNITO_DOMAIN}/login?client_id=${CLIENT_ID}&response_type=code&scope=email+openid+profile&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`;
  window.location.href = url;
};

export const logoutFromCognito = () => {
  const url = `${COGNITO_DOMAIN}/logout?client_id=${CLIENT_ID}&logout_uri=${encodeURIComponent(REDIRECT_URI)}`;
  window.location.href = url;
};

// Récupérer l'utilisateur à partir du code OAuth
export const parseUserFromUrl = (): User | null => {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  if (!code) return null;

  // Ici tu peux échanger le code via ton backend pour un token
  // et ensuite retourner les informations de l'utilisateur.
  // Pour l'instant on retourne un utilisateur fictif pour test
  return {
    id: "123",
    name: "Test User",
    email: "test@ech-ry.com",
  };
};
