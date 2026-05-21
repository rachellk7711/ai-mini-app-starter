"use client";

import { useState } from "react";
import Image from "next/image";

type Mode = "intro" | "comfort" | "diary" | "quote" | "email";

const MODES = [
  {
    id: "intro" as Mode,
    emoji: "✨",
    title: "AI 자기소개 도우미",
    sub: "키워드 3개로 따뜻한 자기소개 글을 만들어드려요",
    placeholder: "나를 표현하는 키워드 3개",
    label: "나를 표현하는 키워드 3개",
    btn: "자기소개 만들어줘",
  },
  {
    id: "comfort" as Mode,
    emoji: "🌿",
    title: "내 마음 위로 받기",
    sub: "오늘 마음 한 줄을 적으면 따뜻한 위로를 드려요",
    placeholder: "오늘 어떤 마음인가요?",
    label: "오늘 마음 한 줄",
    btn: "위로 받기",
  },
  {
    id: "diary" as Mode,
    emoji: "📔",
    title: "한 줄 일기 펼치기",
    sub: "한 줄 메모가 일기 한 페이지로 펼쳐져요",
    placeholder: "오늘 있었던 일 한 줄",
    label: "오늘 있었던 일 한 줄",
    btn: "일기 펼치기",
  },
  {
    id: "quote" as Mode,
    emoji: "💡",
    title: "AI 명언 생성기",
    sub: "주제 단어 하나로 나만의 명언을 만들어요",
    placeholder: "예: 도전, 우정, 성장…",
    label: "주제 단어",
    btn: "명언 만들기",
  },
  {
    id: "email" as Mode,
    emoji: "✉️",
    title: "메일 문구 다듬기",
    sub: "거친 초안을 정중한 메일로 바꿔드려요",
    placeholder: "보내고 싶은 말을 거칠게 써도 괜찮아요",
    label: "초안 메시지",
    btn: "메일 다듬기",
  },
];

export default function Home() {
  const [selectedMode, setSelectedMode] = useState<Mode | null>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const mode = MODES.find((m) => m.id === selectedMode);

  const handleSubmit = async () => {
    if (!input.trim() || !mode) return;
    setLoading(true);
    setResult("");
    setError("");

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: `${mode.title}: ${input}` }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "오류가 발생했습니다.");
      setResult(data.text);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-12 sm:py-20">

        {/* 헤더 */}
        <header className="mb-10" style={{ position: "relative" }}>
          {/* 꽃 이미지 — 헤더 우측 상단, 텍스트 뒤로 */}
          <Image
            src="/Gemini_Generated_Image_2j7bt92j7bt92j7b.png"
            alt="노란 꽃 일러스트"
            width={200}
            height={145}
            className="object-contain"
            style={{
              position: "absolute",
              top: "-16px",
              right: "-12px",
              pointerEvents: "none",
              border: "none",
              background: "transparent",
              boxShadow: "none",
              zIndex: 0,
            }}
          />
          <p className="eyebrow mb-2" style={{ position: "relative", zIndex: 1 }}>바이브코딩 · 6회차 스타터</p>
          <h1 className="font-extrabold leading-tight mb-5" style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", whiteSpace: "nowrap", position: "relative", zIndex: 1 }}>
            <span
              style={{
                color: "#1a6b3a",
                border: "2.5px solid #1a6b3a",
                borderRadius: "0.5rem",
                padding: "0.2em 0.6em",
                display: "inline-block",
                lineHeight: 1.4,
              }}
            >
              내 사이트에 <em style={{ fontStyle: "normal", background: "linear-gradient(transparent 60%, #F0C34A 60%)", padding: "0 0.1em" }}>AI 심장</em> 달기
            </span>
          </h1>
          <p className="text-gray-500 text-base" style={{ lineHeight: 2, marginTop: "0.5rem" }}>
            Gemini API · .env · .gitignore 의 첫 만남. 오늘은 다섯 가지 AI 미니앱 중 하나를 골라, 한 사이클을 끝까지 돌려봅니다.
          </p>
        </header>

        <hr className="border-[var(--line)] mb-8" />

        {/* 모드 선택 화면 */}
        {!selectedMode ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMode(m.id)}
                className="mode-card text-left"
              >
                <span className="mode-emoji">{m.emoji}</span>
                <span className="mode-title">{m.title}</span>
                <span className="mode-sub">{m.sub}</span>
              </button>
            ))}
          </div>
        ) : (
          /* 선택된 모드 화면 */
          <div>
            <button
              onClick={() => { setSelectedMode(null); setInput(""); setResult(""); setError(""); }}
              className="btn-ghost mb-6"
            >
              ← 모드 다시 고르기
            </button>

            <div className="mb-6">
              <p className="text-2xl font-bold mb-1">
                {mode?.emoji} {mode?.title}
              </p>
              <p className="text-gray-500 text-sm">{mode?.sub}</p>
            </div>

            <div className="input-block mb-4">
              <label className="block font-semibold mb-2 text-sm">{mode?.label}</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={mode?.placeholder}
                rows={4}
              />
            </div>

            <div className="flex gap-3 mb-6">
              <button
                onClick={handleSubmit}
                disabled={loading || !input.trim()}
                className="btn-primary"
              >
                {loading ? "생성 중…" : mode?.btn}
              </button>
              <button
                onClick={() => { setInput(""); setResult(""); setError(""); }}
                className="btn-ghost"
              >
                지우기
              </button>
            </div>

            {error && (
              <div className="callout danger mb-4">
                <b>잠깐.</b> {error}
              </div>
            )}

            {result && (
              <div className="result-box">
                {result}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
