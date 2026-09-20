const express = require('express');
const { ticks } = require('./wsClient');
const { analyzeDigits, getStreak } = require('./analysis');

const app = express();

app.get('/analyze', (req, res) => {
  if (ticks.length === 0) {
    return res.json({ error: 'No tick data yet' });
  }

  const analysis = analyzeDigits(ticks);
  const streak = getStreak(ticks);

  res.json({
    analysis,
    streak
  });
});
  app.get('/ticks', (req, res) => {
  res.json(ticks);
});
app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});