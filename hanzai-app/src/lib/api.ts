const SYSTEM_BASES = `Eres un asistente de chino mandarín. Genera una explicación breve con caracteres chinos reales. Solo JSON.

{"bases":{"contenido":"texto con hanzi, pinyin y ejemplos en chino, explicado en español el por qué se escribe así el chino en este tema."}}

Incluye ejemplos en chino con su pinyin. Respuesta solo el JSON.`;

const SYSTEM_ORACIONES = `Eres un asistente de chino mandarín. Genera @COUNT@ oraciones en caracteres chinos reales. Solo JSON, sin markdown ni texto adicional.

Ejemplo de 1 oración correcta (sobre comida):
{"oraciones":[{
  "frase":"我喜欢吃苹果",
  "pinyin":"wǒ xǐhuān chī píngguǒ",
  "traduccion":"Me gusta comer manzanas",
  "desglose":[
    {"segmento":"我","pinyin":"wǒ","significado":"yo"},
    {"segmento":"喜欢","pinyin":"xǐhuān","significado":"gustar"},
    {"segmento":"吃","pinyin":"chī","significado":"comer"},
    {"segmento":"苹果","pinyin":"píngguǒ","significado":"manzana"}
  ],
  "justificacion":"En chino el orden más común es Sujeto + Verbo + Objeto (SVO). 我 (yo) es el sujeto. 喜欢 (gustar) funciona como verbo principal y suele ir seguido de otro verbo para indicar algo que te gusta hacer. 吃 (comer) especifica la acción, y 苹果 (manzana) es el objeto de esa acción. Literalmente la estructura es: 'Yo + gustar + comer + manzanas', equivalente a 'Me gusta comer manzanas'.",
  "elementos_variables":[
    {"posicion":0,"valor_original":"我","alternativas":[
      {"valor":"他","representacion":"él","pinyin":"tā","significado":"él","traduccion":"A él le gusta comer manzanas"},
      {"valor":"她","representacion":"ella","pinyin":"tā","significado":"ella","traduccion":"A ella le gusta comer manzanas"},
      {"valor":"您","representacion":"usted","pinyin":"nín","significado":"usted","traduccion":"A usted le gusta comer manzanas"}
    ]},
    {"posicion":3,"valor_original":"苹果","alternativas":[
      {"valor":"香蕉","representacion":"plátano","pinyin":"xiāngjiāo","significado":"plátano","traduccion":"Me gusta comer plátanos"},
      {"valor":"面包","representacion":"pan","pinyin":"miànbāo","significado":"pan","traduccion":"Me gusta comer pan"},
      {"valor":"米饭","representacion":"arroz","pinyin":"mǐfàn","significado":"arroz","traduccion":"Me gusta comer arroz"}
    ]}
  ]
}]}

REQUISITOS ESTRICTOS:
- @COUNT@ oraciones NUEVAS sobre el tema indicado. NO repetir existentes
- TODOS los campos "frase" y "segmento" deben ser CARACTERES CHINOS REALES (nunca español, nunca pinyin)
- 1+ elemento_variable por oración, exactamente 3 alternativas cada uno
- alternativas: valor=chino, representacion=español, pinyin=con TONOS DIACRÍTICOS (wǒ, nín, tā, NO wo3, ni2, ta1), significado=español, traduccion=frase completa en español con esa alternativa`;

export function buildRequestBodyBases(query: string, model: string) {
  const userPrompt = `Explica: "${query}".`;
  return {
    model,
    messages: [
      { role: 'system' as const, content: SYSTEM_BASES },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: false,
    include_reasoning: false,
    temperature: 0.3,
    max_tokens: 1500,
  };
}

export function buildRequestBodyOraciones(
  query: string,
  model: string,
  existingFrases: string[],
  count: number,
) {
  const existingText = existingFrases.length > 0
    ? `\nYA EXISTEN:\n${existingFrases.map((f, i) => `${i + 1}. ${f}`).join('\n')}`
    : '';

  const systemPrompt = SYSTEM_ORACIONES.replace('@COUNT@', String(count));
  const userPrompt = `Tema: "${query}". Genera ${count} oraciones NUEVAS en chino.${existingText}`;

  return {
    model,
    messages: [
      { role: 'system' as const, content: systemPrompt },
      { role: 'user' as const, content: userPrompt },
    ],
    stream: false,
    include_reasoning: false,
    temperature: 0.5,
    max_tokens: 8000,
  };
}
