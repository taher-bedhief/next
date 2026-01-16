import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const res = NextResponse.json({ success: true });

  const host = req.headers.get("host") ?? "";
  const isProd = host.includes("ech-ry.com");

  const cookieOptions = {
    httpOnly: true,
    secure: isProd, 
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0, 
  };

  res.cookies.set("id_token", "", cookieOptions);
  res.cookies.set("access_token", "", cookieOptions);
  res.cookies.set("refresh_token", "", cookieOptions);

  return res;
}
