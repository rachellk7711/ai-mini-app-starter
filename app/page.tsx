"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");

  const handleCreateImage = () => {
    console.log("입력값:", input);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      <div className="max-w-2xl mx-auto px-6 py-12 sm:py-20 flex flex-col items-center">
        {/* 헤더 섹션 */}
        <header className="text-center mb-10">
          <h1 
            className="text-3xl sm:text-4xl font-extrabold mb-4"
            style={{ color: "#22989D" }}
          >
            내가 그리는 한 장면
          </h1>
          <p className="text-gray-600 text-lg">
            원하는 풍경을 한국어로 적어보세요
          </p>
        </header>

        {/* 입력 섹션 */}
        <div className="w-full space-y-6">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="예: 노을 지는 바닷가의 작은 등대"
            className="w-full h-32 p-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 transition-all resize-none"
            style={{ 
              borderColor: "#e5e7eb",
              focusRingColor: "#22989D" 
            }}
            onFocus={(e) => (e.target.style.borderColor = "#22989D")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
          
          <button
            onClick={handleCreateImage}
            className="w-full py-4 text-xl font-bold text-white rounded-xl shadow-lg transform transition-all active:scale-95 hover:opacity-90"
            style={{ backgroundColor: "#C84726" }}
          >
            그림 만들기
          </button>
        </div>

        {/* 이미지 결과 섹션 (자리표시자) */}
        <div className="w-full mt-12">
          <div 
            className="aspect-square w-full flex flex-col items-center justify-center rounded-2xl border-4 border-dashed border-gray-300 bg-gray-50 text-gray-400 p-8 text-center"
          >
            <svg 
              className="w-16 h-16 mb-4 opacity-20" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <p className="text-xl font-medium">여기에 그림이 나타나요</p>
          </div>
        </div>
      </div>
    </main>
  );
}
