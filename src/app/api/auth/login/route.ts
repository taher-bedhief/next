import { NextRequest, NextResponse } from "next/server";
import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({
  region: process.env.COGNITO_REGION!,
});

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    console.log("COGNITO_CLIENT_ID:", process.env.COGNITO_CLIENT_ID); 
    console.log("COGNITO_REGION:", process.env.COGNITO_REGION);

    const command = new InitiateAuthCommand({
      AuthFlow: "USER_PASSWORD_AUTH",
      ClientId: process.env.COGNITO_CLIENT_ID!, 
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    });

    const response = await client.send(command);
    const result = response.AuthenticationResult;

    if (!result?.IdToken || !result.AccessToken) {
      console.error("Cognito login failed: no tokens returned", response);
      return NextResponse.json({ error: "Auth failed" }, { status: 401 });
    }

    const res = NextResponse.json({ success: true });

    res.cookies.set("id_token", result.IdToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });

    res.cookies.set("access_token", result.AccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });

    if (result.RefreshToken) {
      res.cookies.set("refresh_token", result.RefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 30 * 24 * 60 * 60,
      });
    }

    return res;
  } catch (err: any) {
    console.error("Cognito login error:", err); 
    return NextResponse.json(
      { error: err.message || "Invalid credentials" },
      { status: 401 }
    );
  }
}
