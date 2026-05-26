const SYSTEM_BASES = `Eres un asistente de aprendizaje de chino mandarín. Genera una explicación breve en formato JSON.

Estructura:
{"bases":{"contenido":"explicación con caracteres, pinyin y cuándo usar"}}

Incluye ejemplos relevantes. Responde SOLO con el JSON.`;

const SYSTEM_SINGLE_ORACION = `Genera 1 oración en chino mandarín. Responde SOLO con JSON.

{"oraciones":[
  {
    "frase": "chino simplificado",
    "pinyin": "con tonos",
    "traduccion": "al español completo",
    "desglose": [
      {"segmento": "hanzi", "pinyin": "tonos", "significado": "función gramatical"}
    ],
    "justificacion": "regla gramatical",
    "elementos_variables": [
      {
        "posicion": 0,
        "valor_original": "texto",
        "alternativas": [
          {"valor": "opción 1", "representacion": "etiqueta 1", "pinyin": "pinyin de opción 1", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"},
          {"valor": "opción 2", "representacion": "etiqueta 2", "pinyin": "pinyin de opción 2", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"},
          {"valor": "opción 3", "representacion": "etiqueta 3", "pinyin": "pinyin de opción 3", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"}
        ]
      }
    ]
  }
]}

REQUISITOS: 1 oración. Traducción completa. 1+ elemento variable con 3 alternativas. Pinyin con tonos en cada segmento. CADA alternativa debe incluir "pinyin" (solo de esa palabra), "significado" (en español de esa palabra) y "traduccion" (frase completa traducida con esa alternativa).`;

export function buildRequestBodyBases(query: string, model: string) {
  const userPrompt = `Da una explicación breve sobre: "${query}".`;
  return {
    model,
    messages: [
      { role: 'system' as const, content: SYSTEM_BASES },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: false,
    include_reasoning: false,
    temperature: 0.3,
    max_tokens: 2000,
  };
}

export function buildRequestBodySingleOracion(
  query: string,
  model: string,
  existingFrases: string[],
) {
  const existingText = existingFrases.length > 0
    ? `\nYA EXISTEN (NO REPITAS):\n${existingFrases.map((f, i) => `${i + 1}. ${f}`).join('\n')}`
    : '';

  const userPrompt = `Tema: "${query}". Genera 1 oración NUEVA.${existingText}`;

  return {
    model,
    messages: [
      { role: 'system' as const, content: SYSTEM_SINGLE_ORACION },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: false,
    include_reasoning: false,
    temperature: 0.4,
    max_tokens: 2000,
  };
}

const SYSTEM_MORE_ORACIONES = `Genera oraciones en chino mandarín. Responde SOLO con JSON.

{"oraciones":[
  {
    "frase": "chino simplificado",
    "pinyin": "con tonos",
    "traduccion": "al español completo",
    "desglose": [
      {"segmento": "hanzi", "pinyin": "tonos", "significado": "función gramatical"}
    ],
    "justificacion": "regla gramatical",
    "elementos_variables": [
      {
        "posicion": 0,
        "valor_original": "texto",
        "alternativas": [
          {"valor": "opción 1", "representacion": "etiqueta 1", "pinyin": "pinyin de opción 1", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"},
          {"valor": "opción 2", "representacion": "etiqueta 2", "pinyin": "pinyin de opción 2", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"},
          {"valor": "opción 3", "representacion": "etiqueta 3", "pinyin": "pinyin de opción 3", "significado": "significado en español", "traduccion": "traducción completa de la frase con esta opción"}
        ]
      }
    ]
  }
]}

REQUISITOS: @COUNT@ oraciones NUEVAS. NO repetir existentes. Traducción completa. 1+ elemento variable con 3 alternativas. Pinyin con tonos. CADA alternativa debe incluir "pinyin" (solo de esa palabra), "significado" (en español de esa palabra) y "traduccion" (frase completa traducida con esa alternativa).`;

export function buildRequestBodyMoreOraciones(
  query: string,
  model: string,
  existingFrases: string[],
  count: number,
) {
  const existingText = existingFrases.length > 0
    ? `\nYA EXISTEN (NO REPITAS):\n${existingFrases.map((f, i) => `${i + 1}. ${f}`).join('\n')}`
    : '';

  const systemPrompt = SYSTEM_MORE_ORACIONES.replace('@COUNT@', String(count));
  const userPrompt = `Tema: "${query}". Genera ${count} oraciones NUEVAS.${existingText}`;

  return {
    model,
    messages: [
      { role: 'system' as const, content: systemPrompt },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: false,
    include_reasoning: false,
    temperature: 0.6,
    max_tokens: 8000,
  };
}
