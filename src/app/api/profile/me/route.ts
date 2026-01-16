import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken } from "@/lib/auth/jwks";
import dbConnect from "@/lib/db";
import User from "@/lib/models/user";

export const dynamic = "force-dynamic";

// ✅ Route GET pour récupérer le profil utilisateur
export async function GET(req: NextRequest) {
  try {
    // Vérifier le token Cognito
    const idToken = req.cookies.get("id_token")?.value;
    if (!idToken) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    let payload: any;
    try {
      payload = await verifyIdToken(
        idToken,
        process.env.COGNITO_USER_POOL_ID!,
        process.env.COGNITO_REGION!
      );
    } catch (err) {
      console.error("Token verification failed:", err);
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const email = payload.email;
    if (!email) {
      return NextResponse.json(
        { success: false, message: "Invalid token payload" },
        { status: 401 }
      );
    }

    // Connexion Mongo
    await dbConnect();

    // Chercher le profil
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Profile not found" },
        { status: 404 }
      );
    }

    // ✅ Retourner le profil
    return NextResponse.json({ success: true, user });
  } catch (err) {
    console.error("Profile fetch error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
