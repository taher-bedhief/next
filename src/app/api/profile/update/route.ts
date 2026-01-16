import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken } from "@/lib/auth/jwks";
import dbConnect from "@/lib/db";
import User from "@/lib/models/user";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 🔑 Vérifier le token Cognito
    const idToken = req.cookies.get("id_token")?.value;
    if (!idToken) {
      return NextResponse.json({ success: false, message: "Not authenticated" }, { status: 401 });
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
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
    }

    const email = payload.email; // ✅ email vient du token Cognito
    if (!email) {
      return NextResponse.json({ success: false, message: "Invalid token payload" }, { status: 401 });
    }

    // ✅ Connexion Mongo
    await dbConnect();

    // ✅ Mettre à jour ou créer le profil utilisateur
    await User.updateOne(
      { email }, // clé unique
      {
        $set: {
          name: body.name,
          bio: body.bio,
          avatar: body.avatar,
          phone: body.phone,
          address: {
            street: body.street,
            city: body.city,
            country: body.country,
            zipCode: body.zipCode,
          },
        },
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true, message: "Profile updated successfully" });
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
