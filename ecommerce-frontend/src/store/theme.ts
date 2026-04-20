import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ThemeStore = {
  darkMode: boolean;
  toggleTheme: () => void;
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      darkMode: false,
      toggleTheme: () => set({ darkMode: !get().darkMode }),
    }),
    {
      name: 'theme-storage',
    },
  ),
);