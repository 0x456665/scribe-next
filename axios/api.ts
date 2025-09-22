"use client";
import axios from "axios";
import { useUserStore } from "@/store/userStore";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Request interceptor: attach token
api.interceptors.request.use((config) => {
    const token = useUserStore.getState()?.accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// let store: { refreshAuth: () => void } | null = null;
// export const setAuthStore = (auth: { refreshAuth: () => void }) => {
//   store = auth;
// };

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/auth/refresh")
        ) {
            originalRequest._retry = true;

            try {
                const res = await api.get("/api/v1/auth/refresh");
                if (res.status === 200) {
                    const token = res.data.access_token;
                    // localStorage.setItem("access_token", token);
                    useUserStore.getState().setAccessToken(token);

                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                localStorage.removeItem("access_token");
                window.location.href = "/authentication/login";
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    },
);

export const authAPI = {
    login: (email: string, password: string) => api.post("/api/v1/auth/login", { email, password }),

    register: (email: string, password: string) =>
        api.post("/api/v1/auth/register", { email, password }),

    getMe: () => api.get("/api/v1/auth/me"),

    logout: () => api.post("/api/v1/auth/logout"),

    refresh: () => api.get("/api/v1/auth/refresh"),
};

export const transcriptionAPI = {
    transcribe: (audioFile: File) => {
        const formData = new FormData();
        formData.append("file", audioFile, audioFile.name);
        return api.post("/api/v1/transcriptions/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
    getTranscriptions: () => api.get("/api/v1/transcriptions/"),
    deleteTranscription: (id: number) => api.delete(`/api/v1/transcriptions/${id}`),
    getOneTranscription: (id: number) => api.get(`/api/v1/transcriptions/${id}/`),
};

export default api;
