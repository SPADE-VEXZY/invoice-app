import { create } from "zustand";
import { persist } from "zustand/middleware";

type TokenState = {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
};

const useTokenStore = create<TokenState>()(
  persist(
    (set) => ({
      token: null,

      setToken: (token) => set({ token: token }),

      clearToken: () => set({ token: null }),
    }),
    {
      name: "auth-token-storage", // key name in localStorage
    }
  )
);

export default useTokenStore;
