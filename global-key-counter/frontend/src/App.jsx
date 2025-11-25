import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");

    ws.onmessage = (msg) => setCount(Number(msg.data));
    ws.onerror = (err) => console.error("WebSocket ошибка:", err);

    return () => ws.close();
  }, []);

  return (
    <div className="App">
      <header>
        <h1>Используйте клавиши</h1>
        <p>Нажимайте <strong>A</strong> чтобы увеличить и <strong>S</strong> чтобы уменьшить</p>
      </header>

      <main>
        <div className="counter-wrapper">
          <div className="key-label">A +</div>
          <div className="counter">{count}</div>
          <div className="key-label">S -</div>
        </div>
      </main>

      <footer>
        <p>Глобальный счётчик клавиш на Node.js + React</p>
      </footer>
    </div>
  );
}

export default App;
