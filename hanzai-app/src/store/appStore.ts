import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LessonData } from '@/types/lesson';

export type Screen = 'welcome' | 'settings' | 'home' | 'learning' | 'history';
export type PreviousScreen = 'home' | 'history';

export interface HistoryItem {
  id: string;
  query: string;
  timestamp: number;
  language: string;
  cached: boolean;
}

interface AppState {
  language: string | null;
  apiKey: string;
  model: string;
  history: HistoryItem[];
  currentScreen: Screen;
  previousScreen: PreviousScreen;
  currentQuery: string;
  lessonCache: Record<string, LessonData>;

  setLanguage: (lang: string) => void;
  setApiConfig: (apiKey: string, model: string) => void;
  addToHistory: (query: string) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  clearCache: () => void;
  cacheLesson: (query: string, data: LessonData) => void;
  getCachedLesson: (query: string) => LessonData | null;
  navigate: (screen: Screen) => void;
  startLearning: (query: string) => void;
  openSettings: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: null,
      apiKey: '',
      model: 'deepseek/deepseek-v4-flash:free',
      history: [],
      currentScreen: 'welcome',
      previousScreen: 'home',
      currentQuery: '',
      lessonCache: {},

      setLanguage: (lang) => set({ language: lang }),
      setApiConfig: (apiKey, model) => set({ apiKey, model }),
      addToHistory: (query) => {
        const cached = query in get().lessonCache;
        const item: HistoryItem = {
          id: crypto.randomUUID(),
          query,
          timestamp: Date.now(),
          language: get().language ?? 'zh',
          cached,
        };
        set((s) => ({
          history: [item, ...s.history.filter((h) => h.query !== query)].slice(0, 50),
        }));
      },
      removeFromHistory: (id) => set((s) => ({
        history: s.history.filter((item) => item.id !== id)
      })),
      clearHistory: () => set({ history: [] }),
      clearCache: () => set({
        lessonCache: {},
        history: get().history.map((h) => ({ ...h, cached: false })),
      }),
      cacheLesson: (query, data) => {
        set((s) => {
          const cache = { ...s.lessonCache, [query]: data };
          const keys = Object.keys(cache);
          if (keys.length > 20) {
            const oldest = keys[0];
            delete cache[oldest];
          }
          return {
            lessonCache: cache,
            history: s.history.map((h) =>
              h.query === query ? { ...h, cached: true } : h
            ),
          };
        });
      },
      getCachedLesson: (query) => get().lessonCache[query] ?? null,
      navigate: (screen) => set({ currentScreen: screen }),
      startLearning: (query) => set({ currentQuery: query, currentScreen: 'learning' }),
      openSettings: () => set((s) => ({
        previousScreen: s.currentScreen === 'home' || s.currentScreen === 'history' ? s.currentScreen : 'home',
        currentScreen: 'settings',
      })),
    }),
    {
      name: 'hanzai-app-store',
      partialize: (state) => ({
        language: state.language,
        apiKey: state.apiKey,
        model: state.model,
        history: state.history,
        lessonCache: state.lessonCache,
        currentScreen: state.currentScreen,
        previousScreen: state.previousScreen,
        currentQuery: state.currentQuery,
      }),
    }
  )
);
