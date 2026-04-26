import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Palette = 'cream' | 'sage' | 'rose' | 'denim'
type Lang = 'fr' | 'en'

interface UIState {
  palette: Palette
  lang: Lang
  sidebarCollapsed: boolean
  tweaksOpen: boolean
  toast: string | null
  setPalette: (p: Palette) => void
  setLang: (l: Lang) => void
  toggleSidebar: () => void
  setTweaksOpen: (open: boolean) => void
  showToast: (msg: string) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      palette: 'cream',
      lang: 'fr',
      sidebarCollapsed: false,
      tweaksOpen: false,
      toast: null,
      setPalette: (palette) => {
        document.documentElement.setAttribute('data-palette', palette)
        set({ palette })
      },
      setLang: (lang) => {
        document.documentElement.setAttribute('lang', lang)
        set({ lang })
      },
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setTweaksOpen: (tweaksOpen) => set({ tweaksOpen }),
      showToast: (msg) => {
        set({ toast: msg })
        setTimeout(() => set({ toast: null }), 3000)
      },
    }),
    {
      name: 'candidature.ui.v1',
      // WHY: on persiste palette + lang mais pas les états éphémères (tweaks, toast)
      partialize: (s) => ({ palette: s.palette, lang: s.lang }),
      onRehydrateStorage: () => (state) => {
        if (state?.palette) {
          document.documentElement.setAttribute('data-palette', state.palette)
        }
        if (state?.lang) {
          document.documentElement.setAttribute('lang', state.lang)
        }
      },
    },
  ),
)
