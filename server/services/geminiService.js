const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateDraft(topic) {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const prompt = `Rédige un article de blog professionnel en français sur le sujet suivant : "${topic}". 
L'article doit contenir :
- Un titre accrocheur
- Une introduction captivante
- 3 sections principales bien structurées
- Une conclusion
Format: JSON avec { title, content }`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return JSON.parse(text);
}

async function summarizeText(text) {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const prompt = `Résume le texte suivant en 3-4 phrases clés en français : "${text}"`;
  const result = await model.generateContent(prompt);
  return result.response.text();
}

module.exports = { generateDraft, summarizeText };
