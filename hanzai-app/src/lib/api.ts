const SYSTEM_BASES = `Eres un asistente de aprendizaje de chino mandarín. Genera una explicación breve en formato JSON.

Estructura:
{"bases":{"contenido":"explicación con caracteres, pinyin y cuándo usar"}}

Incluye ejemplos relevantes. Responde SOLO con el JSON.`;

const SYSTEM_ORACIONES = `Eres un asistente de aprendizaje de chino mandarín. Genera oraciones de ejemplo en formato JSON.

Estructura:
{"oraciones":[
  {
    "frase": "oración en chino simplificado",
    "pinyin": "transcripción con tonos",
    "desglose": [
      {"segmento": "parte en hanzi", "pinyin": "pronunciación", "significado": "función gramatical"}
    ],
    "justificacion": "regla gramatical",
    "elementos_variables": [
      {
        "posicion": 0,
        "valor_original": "texto original",
        "alternativas": [
          {"valor": "alternativa", "representacion": "etiqueta"}
        ]
      }
    ]
  }
]}

CRÍTICO: Incluye exactamente 5 oraciones. Cada una debe tener al menos 1 elemento variable con 3 alternativas. Incluye PINYIN en cada segmento del desglose. Responde SOLO con el JSON.`;

export function buildRequestBodyBases(query: string, model: string) {
  const userPrompt = `Da una explicación breve sobre: "${query}".`;
  return {
    model,
    messages: [
      { role: 'system' as const, content: SYSTEM_BASES },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: true,
    temperature: 0.3,
    max_tokens: 2000,
  };
}

export function buildRequestBodyOraciones(query: string, model: string) {
  const userPrompt = `Genera 5 oraciones de ejemplo sobre: "${query}". Muestra la palabra en contextos variados.`;
  return {
    model,
    messages: [
      { role: 'system' as const, content: SYSTEM_ORACIONES },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: true,
    temperature: 0.3,
    max_tokens: 4000,
  };
}
