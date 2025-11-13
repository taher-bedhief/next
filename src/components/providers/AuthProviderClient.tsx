// src/components/providers/AuthProviderClient.tsx
"use client";

import React from "react";
import AuthProvider from "./AuthProvider";

export default function AuthProviderClient({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
