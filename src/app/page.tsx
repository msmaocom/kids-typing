"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { KeyboardView } from "@/components/keyboard/keyboard-view";
import { useTypingStats } from "@/hooks/use-typing-stats";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Card } from "@/components/ui/card";
import { Trophy, Timer, Keyboard, Zap } from "lucide-react";

export default function TypingTools() {
  const { totalCharsToday, wpm, recordKey } = useTypingStats();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [displayText, setDisplayText] = useState<string>("");
  const [lastChar, setLastChar] = useState<string>("");
  const [hasMounted, setHasMounted] = useState(false);

  const playClickSound = useCallback(() => {
    if (typeof window === "undefined") return;
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);

    // For letters, use English, for numbers/special, maybe Chinese
    if (/^[a-zA-Z]$/.test(text)) {
      utterance.lang = "en-US";
      utterance.rate = 1.0;
    } else {
      utterance.lang = "zh-CN";
      utterance.rate = 1.2;
    }
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    setHasMounted(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent defaults for keys like Tab, Space, etc.
      if (["Tab", " ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      const code = e.code;
      setActiveKey(code);
      recordKey(e.key);
      playClickSound();

      if (e.key.length === 1) {
        setLastChar(e.key);
        setDisplayText((prev) => (prev + e.key).slice(-15)); // Show last 15
        speak(e.key);

        // Fun effect for every 10 chars
        if (totalCharsToday % 10 === 0 && totalCharsToday > 0) {
          confetti({
            particleCount: 50,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      } else {
        // Handle special keys
        if (e.key === "Backspace") {
          setDisplayText((prev) => prev.slice(0, -1));
        }
        speak(e.key);
      }
    };

    const handleKeyUp = () => {
      setActiveKey(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [recordKey, speak, totalCharsToday, playClickSound]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between p-8 overflow-hidden">
      {/* Stats Header */}
      <div className="w-full max-w-6xl flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent">
            KIDS TYPING
          </h1>
          <p className="text-slate-400 font-medium">看键盘，学字母，快快打字！</p>
        </div>

        <div className="flex gap-4">
          <StatCard
            icon={<Timer className="w-5 h-5 text-orange-400" />}
            label="打字速度 (WPM)"
            value={hasMounted ? wpm : 0}
            suffix="字/分"
          />
          <StatCard
            icon={<Trophy className="w-5 h-5 text-yellow-400" />}
            label="今日累计"
            value={hasMounted ? totalCharsToday : 0}
            suffix="字"
          />
        </div>
      </div>

      {/* Main Display Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={lastChar + totalCharsToday}
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="text-[200px] font-black font-mono text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] z-10 flex items-baseline gap-2"
          >
            {/^[a-zA-Z]$/.test(lastChar) ? (
              <>
                <span>{lastChar.toUpperCase()}</span>
                <span className="text-[120px] opacity-70">{lastChar.toLowerCase()}</span>
              </>
            ) : (
              lastChar || "?"
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex gap-4 h-24 items-center">
          {displayText.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl font-bold text-slate-500"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Keyboard Overlay */}
      <div className="w-full flex flex-col items-center gap-4 pb-8">
        <div className="flex items-center gap-2 text-slate-500 mb-2">
          <Keyboard className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#ede7d9]/30">Mechanical Keyboard Layout 1800-Compact</span>
        </div>

        <div className="relative group">
          <KeyboardView activeKey={activeKey} />

          {/* Small reference photo hint */}
          <div className="absolute -right-24 bottom-0 opacity-20 group-hover:opacity-100 transition-opacity duration-500 hidden xl:block">
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 shadow-xl overflow-hidden w-32 rotate-3 hover:rotate-0 transition-transform">
              <p className="text-[10px] font-bold text-slate-500 mb-1">REFERENCE</p>
              <img src="/keyboard.png" alt="Reference" className="w-full rounded-md" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({ icon, label, value, suffix }: { icon: React.ReactNode, label: string, value: number, suffix: string }) {
  return (
    <Card className="bg-slate-900/50 border-slate-800 p-4 flex gap-4 items-center backdrop-blur-sm">
      <div className="p-3 bg-slate-800 rounded-2xl">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-black text-white">
          {value} <span className="text-sm font-normal text-slate-400">{suffix}</span>
        </p>
      </div>
    </Card>
  );
}
