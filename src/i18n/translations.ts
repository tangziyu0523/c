import { Language } from '@/store';

export type TranslationKey =
  | 'app.title'
  | 'app.subtitle'
  | 'nav.curriculum'
  | 'nav.dojo'
  | 'nav.total_progress'
  | 'nav.prev_lesson'
  | 'nav.next_lesson'
  | 'lesson.select'
  | 'lesson.select_desc'
  | 'lesson.module'
  | 'lesson.lesson'
  | 'lesson.concept'
  | 'lesson.objectives'
  | 'lesson.memory_view'
  | 'lesson.visualizer'
  | 'lesson.code_practice'
  | 'lesson.interactive_sandbox'
  | 'challenge.dojo_title'
  | 'challenge.dojo_desc'
  | 'challenge.apprentice'
  | 'challenge.warrior'
  | 'challenge.master'
  | 'challenge.description'
  | 'challenge.example_test_case'
  | 'challenge.console_output'
  | 'challenge.run_code'
  | 'challenge.reset_code'
  | 'challenge.running'
  | 'challenge.solved'
  | 'challenge.failed'
  | 'error.lesson_load_failed';

const en: Record<TranslationKey, string> = {
  'app.title': 'Ink Wash C Learning',
  'app.subtitle': 'INK WASH C LEARNING',
  'nav.curriculum': 'Curriculum',
  'nav.dojo': 'Dojo',
  'nav.total_progress': 'TOTAL PROGRESS',
  'nav.prev_lesson': 'Previous Lesson',
  'nav.next_lesson': 'Next Lesson',
  'lesson.select': 'Select a Lesson',
  'lesson.select_desc': 'Choose a topic from the sidebar to begin your journey.',
  'lesson.module': 'MODULE',
  'lesson.lesson': 'LESSON',
  'lesson.concept': 'Concept',
  'lesson.objectives': 'Learning Goals',
  'lesson.memory_view': 'Memory View',
  'lesson.visualizer': 'Visualizer',
  'lesson.code_practice': 'Code Practice',
  'lesson.interactive_sandbox': 'Interactive Sandbox',
  'challenge.dojo_title': 'Challenge Dojo',
  'challenge.dojo_desc': 'Sharpen your skills with 30 curated C programming challenges. Progress from Apprentice to Master.',
  'challenge.apprentice': 'Apprentice (Easy)',
  'challenge.warrior': 'Warrior (Medium)',
  'challenge.master': 'Master (Hard)',
  'challenge.description': 'Description',
  'challenge.example_test_case': 'Example Test Case',
  'challenge.console_output': 'CONSOLE OUTPUT',
  'challenge.run_code': 'Run Code',
  'challenge.reset_code': 'Reset',
  'challenge.running': 'Running...',
  'challenge.solved': 'Challenge Solved!',
  'challenge.failed': 'Tests Failed',
  'error.lesson_load_failed': 'Content load failed',
};

const zh: Record<TranslationKey, string> = {
  'app.title': '墨韵C语言',
  'app.subtitle': '水墨风C语言学习',
  'nav.curriculum': '课程',
  'nav.dojo': '道场',
  'nav.total_progress': '总进度',
  'nav.prev_lesson': '上一节',
  'nav.next_lesson': '下一节',
  'lesson.select': '选择一节课程',
  'lesson.select_desc': '从侧边栏选择一个主题开始你的旅程。',
  'lesson.module': '模块',
  'lesson.lesson': '课程',
  'lesson.concept': '核心概念',
  'lesson.objectives': '学习目标',
  'lesson.memory_view': '内存视图',
  'lesson.visualizer': '可视化',
  'lesson.code_practice': '代码练习',
  'lesson.interactive_sandbox': '互动沙盒',
  'challenge.dojo_title': '挑战道场',
  'challenge.dojo_desc': '通过30个精选的C语言挑战磨练你的技能。从学徒晋升为大师。',
  'challenge.apprentice': '学徒 (简单)',
  'challenge.warrior': '武士 (中等)',
  'challenge.master': '宗师 (困难)',
  'challenge.description': '描述',
  'challenge.example_test_case': '示例测试用例',
  'challenge.console_output': '控制台输出',
  'challenge.run_code': '运行代码',
  'challenge.reset_code': '重置',
  'challenge.running': '运行中...',
  'challenge.solved': '挑战完成！',
  'challenge.failed': '测试失败',
  'error.lesson_load_failed': '内容加载失败',
};

export const translations = { en, zh };

export const useTranslation = (lang: Language) => {
  return (key: TranslationKey) => translations[lang][key] || key;
};
