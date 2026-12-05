const express = require('express');
const { generateDraft, summarizeText } = require('../services/geminiService');
const router = express.Router();

router.post('/draft', async (req, res) => {
  try {
    const { topic } = req.body;
    const article = await generateDraft(topic);
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/summarize', async (req, res) => {
  try {
    const { text } = req.body;
    const summary = await summarizeText(text);
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
