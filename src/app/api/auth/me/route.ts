import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken } from "@/lib/auth/jwks";
import jwt from "jsonwebtoken";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const idToken = req.cookies.get("id_token")?.value;

    if (!idToken) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    let payload: any;

    try {
      // ✅ Vérification via JWKS Cognito
      payload = await verifyIdToken(
        idToken,
        process.env.COGNITO_USER_POOL_ID!,
        process.env.COGNITO_REGION!
      );
      console.log("✅ Token vérifié via Cognito JWKS");
    } catch (err) {
      // ⚠️ Fallback decode si la vérification échoue
      console.warn("⚠️ Vérification Cognito échouée, fallback decode:", err);
      payload = jwt.decode(idToken);
    }

    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    // ✅ Normaliser les infos user
    const user = {
      sub: payload.sub ?? null,
      email: payload.email ?? null,
      name: payload.name ?? null,
      picture: payload.picture ?? null,
    };

    // ⚠️ Accepter sub seul comme preuve d'authentification
    if (!user.sub) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    // ✅ Toujours renvoyer authenticated: true si sub existe
    return NextResponse.json(
      {
        authenticated: true,
        user,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("❌ Auth /me error:", err);
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
}
