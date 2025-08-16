import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  email?: string;
  accessToken?: string;
  setEmail: (email: string) => void;
  setAccessToken: (accessToken: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      email: undefined,
      accessToken: undefined,
      logout: () => set({ email: undefined, accessToken: undefined }),
      setEmail: (email) => set({ email }),
      setAccessToken: (accessToken) => set({ accessToken }),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        email: state.email,
        accessToken: state.accessToken,
      }),
    },
  ),
);
