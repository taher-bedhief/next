import jwt, { JwtHeader } from "jsonwebtoken";
import jwkToPem from "jwk-to-pem";

// ✅ Type JWK corrigé : n et e obligatoires
type Jwk = {
  kid: string;
  kty: "RSA";   // Cognito utilise RSA
  n: string;    // modulus obligatoire
  e: string;    // exponent obligatoire
  x5c?: string[];
  use?: string;
};

const jwksCache: Record<string, { keys: Jwk[]; fetchedAt: number }> = {};

// ✅ Générer l’URL JWKS Cognito
function getJwksUri(userPoolId: string, region: string) {
  return `https://cognito-idp.${region}.amazonaws.com/${userPoolId}/.well-known/jwks.json`;
}

// ✅ Récupérer et mettre en cache les clés publiques Cognito
async function fetchJwks(userPoolId: string, region: string) {
  const cacheKey = `${region}:${userPoolId}`;
  const cached = jwksCache[cacheKey];
  const now = Date.now();

  // Cache 10 minutes
  if (cached && now - cached.fetchedAt < 10 * 60 * 1000) {
    return cached.keys;
  }

  const res = await fetch(getJwksUri(userPoolId, region));
  if (!res.ok) throw new Error("Failed to fetch JWKS");
  const { keys } = (await res.json()) as { keys: Jwk[] };

  jwksCache[cacheKey] = { keys, fetchedAt: now };
  return keys;
}

// ✅ Convertir JWK en PEM utilisable par jsonwebtoken
function jwkToPublicKey(jwk: Jwk): string {
  return jwkToPem(jwk);
}

// ✅ Vérifier un id_token Cognito
export async function verifyIdToken(
  idToken: string,
  userPoolId: string,
  region: string
) {
  // Décoder l’en-tête pour récupérer le kid
  const decodedHeader = jwt.decode(idToken, { complete: true }) as
    | { header: JwtHeader }
    | null;
  if (!decodedHeader?.header?.kid) throw new Error("Invalid token header");

  // Récupérer la clé publique correspondante
  const keys = await fetchJwks(userPoolId, region);
  const jwk = keys.find((k) => k.kid === decodedHeader.header.kid);
  if (!jwk) throw new Error("Signing key not found");

  const pubKey = jwkToPublicKey(jwk);
  const issuer = `https://cognito-idp.${region}.amazonaws.com/${userPoolId}`;

  // ✅ Vérification complète du token
  const payload = jwt.verify(idToken, pubKey, {
    algorithms: ["RS256"],
    issuer,
  }) as Record<string, any>;

  return payload;
}
