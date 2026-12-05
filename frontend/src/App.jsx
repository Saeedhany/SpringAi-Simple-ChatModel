import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

// ====== إعدادات الـ Backend ======
const BASE_URL = "http://localhost:8080";

// كل موديل ليه endpoint خاص به في الـ Controllers بتاعتك
const MODELS = [
  { id: "gemini", label: "Gemini (Google)", path: "/api/gemini" },
  { id: "groq", label: "GPT-OSS 120B (Groq)", path: "/api/openAi" },
];

// POST {BASE_URL}{path}  ->  الرسالة في الـ body، والرد نص عادي
async function sendToBackend(message, model) {
  const { path } = MODELS.find((m) => m.id === model);
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain; charset=utf-8" },
    body: message,
  });
  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return await res.text();
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState(MODELS[0].id);
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const reply = await sendToBackend(text, model);
      setMessages((m) => [...m, { role: "ai", text: reply, model }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "error", text: `حصلت مشكلة في الاتصال بالسيرفر: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="app">
      <header className="top">
        <h1>Spring AI Chat</h1>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          aria-label="اختار الموديل"
        >
          {MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </header>

      <main className="feed">
        {messages.length === 0 && (
          <div className="empty">
            <p>اكتب رسالة وابدأ المحادثة.</p>
            <p className="hint">الموديل الحالي: {MODELS.find((m) => m.id === model).label}</p>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`row ${m.role}`}>
            <div className="bubble" dir="auto">
              {m.role === "ai" ? (
                <ReactMarkdown>{m.text}</ReactMarkdown>
              ) : (
                m.text
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="row ai">
            <div className="bubble typing" aria-label="بيكتب">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </main>

      <footer className="composer">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="اكتب رسالتك..."
          rows={1}
          dir="auto"
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          إرسال
        </button>
      </footer>
    </div>
  );
}