const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
  const userMessage = req.body.message;
  const reply = `سلام مهدی جان. گفتی: "${userMessage}". من اینجام، آماده برای قدم‌های بعدی! 😊✨`;
  res.json({ reply: reply });
});

module.exports = router;