// Configuração do Gemini AI
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const generateWithGemini = async (prompt) => {
  if (!GEMINI_API_KEY) {
    throw new Error('Chave da API Gemini não configurada');
  }

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Erro na API Gemini: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Erro ao gerar conteúdo com Gemini:', error);
    throw error;
  }
};

export const generateBlogArticle = async (topic, language, category) => {
  const prompt = `Escreva um artigo sobre "${topic}" em ${language} na categoria ${category}. 
  O artigo deve ser educativo e útil para aprendizes de idiomas. 
  Inclua exemplos práticos e dicas úteis.`;

  return await generateWithGemini(prompt);
};