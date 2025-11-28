"use client";

import axios from "axios";
import Cookies from "js-cookie";

/**
 * Crée ou met à jour un cookie côté client
 */
export const createClientCookie = (
  name: string,
  value: string,
  options: Cookies.CookieAttributes = {}
) => {
  Cookies.set(name, value, {
    path: "/",
    secure: true,
    sameSite: "strict",
    ...options,
  });
};

/**
 * Supprime un cookie côté client
 */
export const removeClientCookie = (name: string) => {
  Cookies.remove(name, { path: "/" });
};

/**
 * Récupère la valeur d’un cookie côté client
 */
export const getClientCookie = (name: string): string | undefined => {
  return Cookies.get(name);
};

/**
 * Récupère les informations de l'utilisateur connecté côté client
 */
export const getUserClient = async (): Promise<any | null> => {
  try {
    const token = Cookies.get("token");
    if (!token) return null;

    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err) {
    console.error("getUserClient error:", err);
    return null;
  }
};
