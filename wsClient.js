const WebSocket = require('ws');

// Shared tick storage (last digits only)
let ticks = [];

// Add digit to array (rolling window of 100)
function addTick(digit) {
  ticks.push(digit);

  if (ticks.length > 100) {
    ticks.shift(); // remove oldest
  }
}

// IMPORTANT: Replace with your REAL app_id from Deriv
const APP_ID = '1089'; // change this

// Create WebSocket connection
const ws = new WebSocket(`wss://ws.derivws.com/websockets/v3?app_id=${APP_ID}`);

// When connection opens
ws.on('open', () => {
  console.log('Connected to Deriv');

  // Subscribe to Volatility 100 index
  ws.send(JSON.stringify({
    ticks: "R_100"
  }));
});

// When message received
ws.on('message', (data) => {
  try {
    const msg = JSON.parse(data);

    if (msg.tick) {
      const price = msg.tick.quote;

      // Extract last digit safely
      const lastDigit = parseInt(price.toString().slice(-1));

      addTick(lastDigit);

      console.log('Digit:', lastDigit);
    }

  } catch (err) {
    console.error('❌ JSON parse error:', err.message);
  }
});

// VERY IMPORTANT: handle errors (prevents crash)
ws.on('error', (err) => {
  console.error('❌ WebSocket error:', err.message);
});

// Optional: detect disconnects
ws.on('close', () => {
  console.log('⚠️ WebSocket closed');
});

// Export ticks so server.js can use it
module.exports = { ticks };