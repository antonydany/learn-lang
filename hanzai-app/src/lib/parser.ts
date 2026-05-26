import { LessonDataSchema, type LessonData } from '@/types/lesson';

export function validateLesson(raw: unknown): { ok: true; data: LessonData } | { ok: false; error: string } {
  const result = LessonDataSchema.safeParse(raw);
  if (result.success) return { ok: true, data: result.data };
  return { ok: false, error: result.error.issues.map((i) => i.message).join(', ') };
}
