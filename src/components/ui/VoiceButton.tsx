"use client";

import { useState } from "react";
import { speak, stopSpeaking } from "@/lib/speech";

interface VoiceButtonProps {
  text: string;
}

export default function VoiceButton({ text }: VoiceButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speak(text);
      const check = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          setIsSpeaking(false);
          clearInterval(check);
        }
      }, 200);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-3 bg-blue-100 text-blue-800 text-lg font-semibold rounded-xl hover:bg-blue-200 active:bg-blue-300 transition-colors min-h-[48px]"
      aria-label={isSpeaking ? "Stop reading aloud" : "Read aloud"}
    >
      <span className="text-2xl">{isSpeaking ? "⏹" : "▶"}</span>
      {isSpeaking ? "Stop" : "Read Aloud"}
    </button>
  );
}
