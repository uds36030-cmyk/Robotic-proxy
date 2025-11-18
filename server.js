const WebSocket = require("ws");

// ==== CONFIG =====
const ESP32_WS = "ws://192.168.4.1/ws";  
// এখানে ESP32-এর WebSocket এন্ডপয়েন্ট (AP mode এর IP)

// =================

const proxyServer = new WebSocket.Server({ port: 8080 });
console.log("Proxy Server Running on ws://localhost:8080");

proxyServer.on("connection", client => {
  console.log("🌐 Web Client Connected");

  const esp32 = new WebSocket(ESP32_WS);

  esp32.on("open", () => {
    console.log("🔌 Connected to ESP32");
  });

  esp32.on("message", msg => {
    client.send(msg.toString());
  });

  client.on("message", msg => {
    esp32.send(msg.toString());
  });

  client.on("close", () => {
    esp32.close();
  });
});
