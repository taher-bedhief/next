// src/lib/auth/cognito.ts
import { CognitoIdentityProviderClient, AdminUpdateUserAttributesCommand } from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({ region: process.env.COGNITO_REGION });

export async function updateUserInCognito(sub: string, data: { name?: string; email?: string; bio?: string; avatar?: string }) {
  const attributes = [];

  if (data.name) attributes.push({ Name: "name", Value: data.name });
  if (data.email) attributes.push({ Name: "email", Value: data.email });
  if (data.bio) attributes.push({ Name: "custom:bio", Value: data.bio });
  if (data.avatar) attributes.push({ Name: "picture", Value: data.avatar });

  const command = new AdminUpdateUserAttributesCommand({
    UserPoolId: process.env.COGNITO_USER_POOL_ID!,
    Username: sub,
    UserAttributes: attributes,
  });

  await client.send(command);
}
