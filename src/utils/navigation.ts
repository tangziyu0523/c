import { modules } from '@/store';

export const findNextLesson = (currentLessonId: string): { moduleId: string; lessonId: string } | null => {
  let foundCurrent = false;

  for (const module of modules) {
    for (const lesson of module.lessons) {
      if (foundCurrent) {
        return { moduleId: module.id, lessonId: lesson.id };
      }
      if (lesson.id === currentLessonId) {
        foundCurrent = true;
      }
    }
  }
  
  return null;
};

export const findPrevLesson = (currentLessonId: string): { moduleId: string; lessonId: string } | null => {
  let prevLesson: { moduleId: string; lessonId: string } | null = null;

  for (const module of modules) {
    for (const lesson of module.lessons) {
      if (lesson.id === currentLessonId) {
        return prevLesson;
      }
      prevLesson = { moduleId: module.id, lessonId: lesson.id };
    }
  }

  return null;
};
