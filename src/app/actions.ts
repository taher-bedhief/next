import axios from "axios";

// Vérifie si l'utilisateur est authentifié (tu as déjà cette fonction)
export const authenticated = async () => {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
      withCredentials: true,
    });
    return !!res.data; // true si connecté, false sinon
  } catch (err) {
    return false;
  }
};

// Nouvelle fonction pour récupérer les infos de l'utilisateur
export const getUser = async () => {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
      withCredentials: true,
    });
    return res.data; // retourne un objet utilisateur, par ex { name: "Taher", email: "..." }
  } catch (err) {
    console.error("getUser error:", err);
    return null;
  }
};

// Déconnexion (déjà présent)
export const removeCookies = async () => {
  try {
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {}, {
      withCredentials: true,
    });
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};
