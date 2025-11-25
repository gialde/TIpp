import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000"); // порт Node.js сервера

    ws.onmessage = (msg) => {
      setCount(Number(msg.data));
    };

    ws.onerror = (err) => console.error("WebSocket ошибка:", err);

    return () => ws.close();
  }, []);

  return (
    <div className="App">
      <h1>Используйте клавиши</h1>
      <div className="counter-wrapper">
        <div className="key-label">A +</div>
        <div className="counter">{count}</div>
        <div className="key-label">S -</div>
      </div>
    </div>
  );
}

export default App;