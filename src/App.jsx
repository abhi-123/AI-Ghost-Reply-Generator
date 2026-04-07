import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [selectedTone, setSelectedTone] = useState("Savage 😏");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState([]);
  const [copied, setCopied] = useState(false);

  //const baseURl = "http://127.0.0.1:8000";
  const baseURl = "https://ai-ghost-reply-generator.onrender.com";

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await fetch(baseURl + "/generate-replies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: message, tone: selectedTone }),
      });

      const data = await res.json();
      console.log(data);
      if (data.success) {
        setResponse(data?.data?.response);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a2e] to-[#16213e] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 space-y-6">
        {/* 🔥 HEADER */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Ghost Reply 😏</h1>
          <p className="text-sm text-gray-400">
            Generate savage, funny & smart replies instantly
          </p>
        </div>

        {/* 💬 INPUT */}
        <div className="space-y-2">
          <label className="text-sm text-gray-300">Paste message</label>
          <textarea
            placeholder="e.g. 'bhai tu reply nahi karta 😒'"
            className="w-full p-3 rounded-xl bg-white/10 border border-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm resize-none"
            rows={3}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
          />
        </div>

        {/* 🎭 TONE SELECT */}
        <div className="flex flex-wrap gap-2">
          {["Savage 😏", "Funny 😂", "Flirty 😉", "Professional 🙂"].map(
            (tone) => {
              const isSelected = selectedTone === tone;

              return (
                <button
                  key={tone}
                  onClick={() => setSelectedTone(tone)}
                  className={`px-3 py-1 text-xs rounded-full border transition cursor-pointer
            ${
              isSelected
                ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-transparent shadow-md"
                : "bg-white/10 text-gray-300 border-white/10 hover:bg-purple-500/20"
            }
          `}
                >
                  {tone}
                </button>
              );
            },
          )}
        </div>

        {/* 🚀 BUTTON */}
        <button
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 font-medium hover:opacity-90 transition disabled:opacity-50"
          disabled={!message || loading}
          onClick={handleSubmit}
        >
          {!loading ? "Generate Replies ⚡" : "Generating..."}
        </button>

        {/* ✨ OUTPUT */}
        <div className="space-y-3">
          {response?.map((item) => (
            <div
              key={item}
              className="bg-white/10 border border-white/10 rounded-xl p-3 flex justify-between items-center"
            >
              <p className="text-sm text-gray-200">{item}</p>
              <button
                className="text-xs bg-purple-500/20 px-2 py-1 rounded-md hover:bg-purple-500/40 transition cursor-pointer"
                onClick={() => handleCopy(item)}
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      </div>
      {copied && (
        <div className="fixed top-6 right-6 bg-black text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in-out">
          ✅ Copied to clipboard
        </div>
      )}
    </div>
  );
}

export default App;
