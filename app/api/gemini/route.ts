import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { prompt } = await request.json();

  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json(
      { error: "prompt를 보내주세요." },
      { status: 400 }
    );
  }

  // 1. API 키 확인 (공백 제거 추가)
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "" || apiKey === "여기에_본인_키를_붙여넣으세요") {
    return NextResponse.json(
      { error: "GEMINI_API_KEY가 설정되지 않았습니다. .env 파일을 확인해주세요." },
      { status: 500 }
    );
  }

  try {
    // 2. Gemini API 초기화 (최신 gemini-3-flash-preview 모델 사용)
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    // 3. 답변 생성
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // 4. 결과 반환
    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Gemini API 호출 중 오류가 발생했습니다: " + error.message },
      { status: 500 }
    );
  }
}

