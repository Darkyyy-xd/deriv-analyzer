// Weighted probability
function weightedProbability(ticks) {
  let evenScore = 0;
  let oddScore = 0;

  ticks.forEach((d, i) => {
    const weight = (i + 1) / ticks.length;

    if (d % 2 === 0) evenScore += weight;
    else oddScore += weight;
  });

  const total = evenScore + oddScore;

  return {
    even: evenScore / total,
    odd: oddScore / total
  };
}

// Streak detection
function getStreak(ticks) {
  if (!Array.isArray(ticks) || ticks.length === 0) return null;

  let last = ticks[ticks.length - 1];
  let count = 1;

  for (let i = ticks.length - 2; i >= 0; i--) {
    if (ticks[i] === last) count++;
    else break;
  }

  return { digit: last, count };
}

// Streak strength
function getStreakStrength(streak) {
  if (!streak) return 0;
  return Math.min(streak.count / 5, 1);
}

// Bias (short vs long)
function getBias(ticks) {
  if (ticks.length < 5) return 0;

  const short = ticks.slice(-20);
  const long = ticks;

  const shortEven =
    short.filter(d => d % 2 === 0).length / short.length;

  const longEven =
    long.filter(d => d % 2 === 0).length / long.length;

  return shortEven - longEven;
}

// Advanced Lean
function getAdvancedLean(ticks, streak) {
  const prob = weightedProbability(ticks);
  const streakStrength = getStreakStrength(streak);
  const bias = getBias(ticks);

  let score = 0;

  // Probability
  score += (prob.even - prob.odd);

  // Bias
  score += bias;

  // Streak
  if (streak && streak.digit % 2 === 0) {
    score += streakStrength * 0.2;
  } else if (streak) {
    score -= streakStrength * 0.2;
  }

  let lean = "Neutral";

  if (score > 0.1) lean = "Lean Even";
  else if (score < -0.1) lean = "Lean Odd";

  return { lean, score, bias, prob };
}

// Confidence
function getConfidence(score) {
  const abs = Math.abs(score);

  if (abs > 0.4) return "High";
  if (abs > 0.2) return "Medium";
  return "Low";
}

// MAIN FUNCTION (this was missing!)
function analyzeDigits(ticks) {
  if (!Array.isArray(ticks) || ticks.length === 0) {
    return null;
  }

  const prob = weightedProbability(ticks);
  const streak = getStreak(ticks);
  const { lean, score, bias } = getAdvancedLean(ticks, streak);
  const confidence = getConfidence(score);

  return {
    even: Number(prob.even.toFixed(2)),
    odd: Number(prob.odd.toFixed(2)),
    streak: streak
      ? `${streak.count} ${streak.digit % 2 === 0 ? "Even" : "Odd"}`
      : "None",
    bias: Number(bias.toFixed(2)),
    lean,
    confidence
  };
}

// EXPORTS (fixed)
module.exports = { analyzeDigits, getStreak };