declare module "jwk-to-pem" {
  /**
   * Représente une clé JWK RSA telle que renvoyée par Cognito.
   */
  export interface JWK {
    kty: "RSA";       // Cognito utilise toujours RSA
    kid: string;      // Key ID
    use?: string;     // Usage (ex: "sig")
    n: string;        // Modulus
    e: string;        // Exponent
    x5c?: string[];   // Certificat optionnel
  }

  export default function jwkToPem(jwk: JWK): string;
}
