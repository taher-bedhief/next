import { NextResponse } from "next/server";
import {
  CognitoIdentityProviderClient,
  ResendConfirmationCodeCommand,
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION,
});

export async function POST(req: Request): Promise<Response> {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    const command = new ResendConfirmationCodeCommand({
      ClientId: process.env.COGNITO_CLIENT_ID!,
      Username: email,
    });

    await client.send(command);

    return NextResponse.json({
      message: "A new confirmation code has been sent to your email.",
    });
  } catch (error: any) {
    console.error("RESEND CONFIRMATION ERROR:", error);

    return NextResponse.json(
      { message: error.message || "Failed to resend confirmation code" },
      { status: 500 }
    );
  }
}
