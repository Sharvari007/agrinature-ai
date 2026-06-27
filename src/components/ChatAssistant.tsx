import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, MessageSquare, RefreshCw, UserCheck, Sprout } from "lucide-react";

export default function ChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: "Namaste! 🙏 I am AgriNature AI, your personal farming companion. I am trained in Indian crops, organic manures (such as cow dung, neem cake, bone meal, and bio-fertilizers), soil pH, and central government schemes like PM-KISAN.\n\nHow is your farm doing today? Ask me any question, for example: 'When should I sow Paddy in West Bengal?' or 'How do I treat Rice Blast organically?'",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const starterChips = [
    "When to sow Paddy in Punjab?",
    "What organic manure increases nitrogen?",
    "Organic treatment for late blight of potato",
    "How to register for PM-KISAN scheme?",
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();
      const modelMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: data.content,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: "I apologize, brother. I had difficulty reaching the server database. Please ensure you are connected and try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[550px]" id="chat-section">
      {/* Informative Side Card */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex-1 flex flex-col gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 inline-block">
              Farming Assistant
            </span>
            <h3 className="font-sans font-semibold text-lg text-emerald-900 mt-1.5 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-emerald-600 animate-pulse" />
              Ask AgriNature AI
            </h3>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              Have a conversation about crop timings, leaf damage, or soil nutrition. Our AI agent is trained to assist in local Indian dialects and agricultural guidelines.
            </p>
          </div>

          <div className="border-t border-stone-100" />

          {/* Preset starter chips list */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Tap to Ask Instantly</span>
            <div className="flex flex-col gap-2">
              {starterChips.map((chip, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(chip)}
                  disabled={loading}
                  className="p-2.5 bg-stone-50 hover:bg-emerald-50/50 border border-stone-100 hover:border-emerald-200 rounded-xl text-left text-[11px] text-stone-600 font-medium transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  💬 "{chip}"
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main chat viewport */}
      <div className="lg:col-span-8 flex flex-col bg-white/80 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md overflow-hidden h-full">
        {/* Chat header */}
        <div className="bg-emerald-50/40 px-5 py-3.5 border-b border-emerald-100/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm font-bold shadow-inner">
              🤖
            </div>
            <div>
              <p className="text-xs font-bold text-stone-850">AgriNature AI Bot</p>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-[9px] font-bold text-emerald-700 uppercase">Expert Mode Live</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages feed */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 max-w-[85%] ${
                m.role === "user" ? "self-end flex-row-reverse" : "self-start"
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs shadow-inner ${
                m.role === "user" ? "bg-stone-200 text-stone-700" : "bg-emerald-600 text-white"
              }`}>
                {m.role === "user" ? "👨‍🌾" : "🤖"}
              </div>
              <div className={`p-4 rounded-3xl text-xs leading-relaxed ${
                m.role === "user" 
                  ? "bg-emerald-600 text-white rounded-tr-none shadow-sm shadow-emerald-700/10" 
                  : "bg-stone-50 border border-stone-100 text-stone-700 rounded-tl-none"
              }`}>
                {/* Parse line breaks into paragraph structure simple wrapper */}
                {m.content.split("\n").map((para, i) => (
                  <p key={i} className={i > 0 ? "mt-2" : ""}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex items-start gap-2.5 self-start">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs animate-bounce">
                🤖
              </div>
              <div className="bg-stone-50 border border-stone-100 p-3.5 rounded-3xl rounded-tl-none flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                <span className="text-[10px] font-semibold text-stone-500">AgriNature is formulating advice...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Inputs panel */}
        <div className="p-3.5 border-t border-stone-100 flex items-center gap-2 bg-stone-50/50">
          <input
            type="text"
            placeholder="Type your agricultural question here (e.g. Cow dung vs green manure quantity)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend(input);
            }}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-white border border-stone-200 rounded-2xl text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-inner"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={loading || !input.trim()}
            className="w-10 h-10 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-md active:scale-95 disabled:opacity-50 transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
