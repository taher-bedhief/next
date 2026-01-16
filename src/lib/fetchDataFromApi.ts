import axios from "axios";

const baseURL =
  typeof window !== "undefined"
    ? `${window.location.origin}/api`
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// ✅ utilitaire pour récupérer le token côté client
function getTokenClient(): string | null {
  if (typeof window !== "undefined") {
    const cookiesStr = document.cookie.split(";");
    const tokenCookie = cookiesStr.find((cookie) =>
      cookie.trim().startsWith("token=")
    );
    return tokenCookie
      ? decodeURIComponent(tokenCookie.split("=")[1].trim())
      : null;
  }
  return null;
}

// Intercepteur axios
axiosInstance.interceptors.request.use(
  async (config) => {
    const token = getTokenClient();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const fetchData = {
  get: async (url: string, params = {}) => {
    try {
      const token = getTokenClient();
      const config = {
        params,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      };
      const response = await axiosInstance.get(url, config);
      return response;
    } catch (error) {
      console.error("Error fetching data:", error);
      throw error;
    }
  },

  post: async (url: string, data = {}) => {
    try {
      const token = getTokenClient();
      const config = {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      };
      const response = await axiosInstance.post(url, data, config);
      return response;
    } catch (error) {
      console.error("Error posting data:", error);
      throw error;
    }
  },
};

export default fetchData;
