import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Lesson {
  id: string;
  title: string;
  moduleId: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    id: 'structs',
    title: 'Module 1: Structs',
    lessons: [
      { id: 'struct-concept', title: '1. What is a Struct?', moduleId: 'structs' },
      { id: 'struct-decl', title: '2. Declaration & Definition', moduleId: 'structs' },
      { id: 'struct-access', title: '3. Member Access', moduleId: 'structs' },
      { id: 'struct-func', title: '4. Structs & Functions', moduleId: 'structs' },
      { id: 'struct-ptr', title: '5. Struct Pointers', moduleId: 'structs' },
      { id: 'struct-nest', title: '6. Arrays & Nesting', moduleId: 'structs' },
      { id: 'struct-typedef', title: '7. Typedef', moduleId: 'structs' },
    ]
  },
  {
    id: 'linked-list',
    title: 'Module 2: Linked Lists',
    lessons: [
      { id: 'll-concept', title: '1. Basic Concepts', moduleId: 'linked-list' },
      { id: 'll-create', title: '2. Create & Add Nodes', moduleId: 'linked-list' },
      { id: 'll-traverse', title: '3. Traversal & Search', moduleId: 'linked-list' },
      { id: 'll-delete', title: '4. Deletion', moduleId: 'linked-list' },
      { id: 'll-advanced', title: '5. Advanced Types', moduleId: 'linked-list' },
      { id: 'll-practice', title: '6. Practice: Josephus', moduleId: 'linked-list' },
    ]
  }
];

export type ViewType = 'lesson' | 'challenge';
export type Theme = 'light' | 'dark';
export type Language = 'en' | 'zh';

interface AppState {
  currentView: ViewType;
  currentModuleId: string;
  currentLessonId: string;
  completedLessons: string[];

  // Theme & Language
  theme: Theme;
  language: Language;
  isSidebarOpen: boolean;

  // Actions
  setView: (view: ViewType) => void;
  setCurrentLesson: (moduleId: string, lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  setTheme: (theme: Theme) => void;
  setLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentView: 'lesson',
      currentModuleId: 'structs',
      currentLessonId: 'struct-concept',
      completedLessons: [],
      theme: 'light',
      language: 'en',
      isSidebarOpen: true,

      setView: (view) => set({ currentView: view }),
      setCurrentLesson: (moduleId, lessonId) => set({
        currentModuleId: moduleId,
        currentLessonId: lessonId,
        currentView: 'lesson'
      }),
      markLessonComplete: (lessonId) => set((state) => ({
        completedLessons: [...new Set([...state.completedLessons, lessonId])]
      })),
      setTheme: (theme) => {
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        set({ theme });
      },
      setLanguage: (lang) => set({ language: lang }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    }),
    {
      name: 'c-learning-storage',
      partialize: (state) => ({
        completedLessons: state.completedLessons,
        theme: state.theme,
        language: state.language,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);
