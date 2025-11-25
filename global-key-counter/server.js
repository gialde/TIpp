// server.js
const { GlobalKeyboardListener } = require("node-global-key-listener");
const WebSocket = require("ws");
const http = require("http");
const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");

const PORT = 3000;
const clientPath = path.join(__dirname, "frontend", "dist"); // React сборка

// --- HTTP сервер ---
const server = http.createServer((req, res) => {
    let filePath = path.join(clientPath, req.url === "/" ? "index.html" : req.url);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("Not found");
        } else {
            let contentType = "text/html";
            if (filePath.endsWith(".js")) contentType = "text/javascript";
            else if (filePath.endsWith(".css")) contentType = "text/css";

            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
});

// --- WebSocket сервер ---
const wss = new WebSocket.Server({ server });
let count = 0;

// --- Глобальный слушатель клавиш ---
const listener = new GlobalKeyboardListener();
listener.addListener(event => {
    if (event.state === "DOWN") {
        const key = event.name.toLowerCase();
        if (key === "a") count++;
        else if (key === "s") count--;

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(count.toString());
            }
        });
    }
});

// --- Запуск сервера и открытие браузера ---
server.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
    const start = process.platform === "darwin" ? "open" :
                  process.platform === "win32" ? "start" : "xdg-open";
    exec(`${start} http://localhost:${PORT}`);
});
