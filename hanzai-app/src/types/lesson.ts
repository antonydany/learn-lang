import { z } from 'zod';

export const AlternativaSchema = z.object({
  valor: z.string(),
  representacion: z.string(),
  pinyin: z.string().optional(),
  significado: z.string().optional(),
  traduccion: z.string().optional(),
});

export const ElementoVariableSchema = z.object({
  posicion: z.number(),
  valor_original: z.string(),
  alternativas: z.array(AlternativaSchema),
});

export const DesgloseSegmentoSchema = z.object({
  segmento: z.string(),
  significado: z.string(),
  pinyin: z.string(),
});

export const OracionSchema = z.object({
  frase: z.string(),
  pinyin: z.string(),
  traduccion: z.string().optional(),
  desglose: z.array(DesgloseSegmentoSchema),
  justificacion: z.string(),
  elementos_variables: z.array(ElementoVariableSchema).default([]),
});

export const LessonDataSchema = z.object({
  bases: z.object({ contenido: z.string() }),
  oraciones: z.array(OracionSchema),
});

export type LessonData = z.infer<typeof LessonDataSchema>;
export type Oracion = z.infer<typeof OracionSchema>;
export type ElementoVariable = z.infer<typeof ElementoVariableSchema>;
export type Alternativa = z.infer<typeof AlternativaSchema>;
