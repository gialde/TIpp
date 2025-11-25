const { GlobalKeyboardListener } = require("node-global-key-listener");
const WebSocket = require("ws");
const http = require("http");
const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");

const PORT = 3000;

// --- HTTP сервер ---
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        fs.readFile(path.join(__dirname, "public", "index.html"), (err, html) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(html);
        });
    }
});

// --- WebSocket сервер ---
const wss = new WebSocket.Server({ server });
let count = 0;

// --- Глобальный слушатель клавиш ---
const listener = new GlobalKeyboardListener();

listener.addListener(event => {
    if (event.state === "DOWN") {
        const key = event.name.toLowerCase();

        // Пример: клавиша 'a' увеличивает, клавиша 's' уменьшает
        if (key === "a") {
            count++;
        } else if (key === "s") {
            count--;
        } else {
            return; // другие клавиши не трогаем
        }

        // Отправляем новое значение всем клиентам
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(count.toString());
            }
        });
    }
});

// --- Запуск сервера и открытие браузера ---
server.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    const start =
        process.platform === "darwin" ? "open" :
        process.platform === "win32" ? "start" :
        "xdg-open";

    exec(`${start} ${url}`);
});


