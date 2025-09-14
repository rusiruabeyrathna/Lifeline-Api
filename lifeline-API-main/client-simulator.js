// client-simulator.js
import WebSocket from "ws";

// Connect to WebSocket server
const ws = new WebSocket("ws://localhost:5000");

ws.on("open", () => {
  console.log("📡 Connected to server");

  // Send fake data every 30 seconds
  setInterval(() => {
    const data = {
      heartRate: Math.floor(Math.random() * (120 - 60 + 1)) + 60, // 60-120 bpm
      oxygenLevel: Math.floor(Math.random() * (100 - 90 + 1)) + 90, // 90-100%
    };

    ws.send(JSON.stringify(data));
    console.log("➡️ Sent:", data);
  }, 30000); // 30 seconds
});

ws.on("message", (msg) => {
  console.log("📩 Server Response:", msg.toString());
});
