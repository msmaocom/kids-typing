"use client";

import { useEffect, useState, useCallback } from "react";
import { KeyboardView } from "@/components/keyboard/keyboard-view";
import { useTypingStats } from "@/hooks/use-typing-stats";
import { KEYBOARD_LAYOUT, NUMPAD_ROWS } from "@/config/keyboard";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Keyboard, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TypingTools() {
  const { totalCharsToday, wpm, recordKey } = useTypingStats();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [displayText, setDisplayText] = useState<string>("");
  const [lastChar, setLastChar] = useState<string>("");
  const [hasMounted, setHasMounted] = useState(false);

  // Practice Modes
  const [practiceMode, setPracticeMode] = useState<"free" | "A" | "B" | "C">("free");
  const [targetKey, setTargetKey] = useState<{ code: string; label: string } | null>(null);
  const [isError, setIsError] = useState(false);

  const playClickSound = useCallback(() => {
    if (typeof window === "undefined") return;
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.8, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
  }, []);

  const playSuccessSound = useCallback(() => {
    if (typeof window === "undefined") return;
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();

    const playTone = (freq: number, time: number, duration: number, volume: number = 0.7) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(volume, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + duration);
    };

    // Bright "ascending" sparkle
    const now = audioCtx.currentTime;
    playTone(880, now, 0.2); // A5
    playTone(1108, now + 0.1, 0.2); // C#6
    playTone(1318, now + 0.2, 0.4); // E6
  }, []);

  const playErrorSound = useCallback(() => {
    if (typeof window === "undefined") return;
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();

    // Softer percussive "thump"
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.8, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return;

    const runSpeech = () => {
      window.speechSynthesis.cancel();
      // Ensure we only speak the character itself, cleaned of any metadata
      const cleanText = text.length > 1 && text !== "Enter" && text !== "Backspace" && text !== "Space"
        ? text.charAt(0)
        : text;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.volume = 1; // Maximum volume
      utterance.rate = 1.0;
      utterance.pitch = 1.3; // Raised pitch by 0.3 for clarity/higher sound

      const voices = window.speechSynthesis.getVoices();

      if (/^[a-zA-Z]$/.test(cleanText)) {
        utterance.lang = "en-US";
        // Look for common male voices by name or attribute
        const maleVoice = voices.find(v => v.name === "Alex") ||
          voices.find(v => v.name === "Fred") ||
          voices.find(v => v.name.toLowerCase().includes("male") && v.lang.startsWith("en"));
        if (maleVoice) utterance.voice = maleVoice;
      } else {
        utterance.lang = "zh-CN";
        const zhMaleVoice = voices.find(v => v.name.toLowerCase().includes("kangkang")) ||
          voices.find(v => v.name.toLowerCase().includes("male") && v.lang.startsWith("zh"));
        if (zhMaleVoice) utterance.voice = zhMaleVoice;
      }

      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      runSpeech();
    } else {
      window.speechSynthesis.onvoiceschanged = runSpeech;
    }
  }, []);

  const pickRandomTarget = useCallback(() => {
    const allKeys = [...KEYBOARD_LAYOUT.flat(), ...NUMPAD_ROWS.flat()];
    const validKeys = allKeys.filter(k => k.label && k.label.length === 1);

    // Separate keys into letters and others (numbers/symbols)
    const letters = validKeys.filter(k => /^[a-zA-Z]$/.test(k.label));
    const others = validKeys.filter(k => !/^[a-zA-Z]$/.test(k.label));

    // 80% chance for a letter, 20% for numbers/symbols
    let random;
    if (Math.random() < 0.8 && letters.length > 0) {
      random = letters[Math.floor(Math.random() * letters.length)];
    } else {
      random = others[Math.floor(Math.random() * others.length)];
    }

    setTargetKey({ code: random.code, label: random.label });
    speak(random.label);
    setIsError(false);
  }, [speak]);

  useEffect(() => {
    if (practiceMode === "A" && !targetKey) {
      pickRandomTarget();
    }
  }, [practiceMode, targetKey, pickRandomTarget]);

  useEffect(() => {
    setHasMounted(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["Tab", " ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      const code = e.code;
      setActiveKey(code);
      playClickSound();

      if (practiceMode === "A" && targetKey) {
        if (code === targetKey.code) {
          setIsError(false);
          setLastChar(targetKey.label);
          recordKey(targetKey.label);
          playSuccessSound();
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });

          setTimeout(() => {
            pickRandomTarget();
          }, 600);
        } else {
          setIsError(true);
          playErrorSound();
        }
        return;
      }

      // Free Mode
      if (e.key.length === 1) {
        setLastChar(e.key);
        setDisplayText((prev) => (prev + e.key).slice(-15));
        recordKey(e.key);
        speak(e.key);

        if (totalCharsToday % 10 === 0 && totalCharsToday > 0) {
          confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
        }
      } else {
        if (e.key === "Backspace") setDisplayText((prev) => prev.slice(0, -1));
        speak(e.key);
      }
    };

    const handleKeyUp = () => setActiveKey(null);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [recordKey, speak, totalCharsToday, playClickSound, practiceMode, targetKey, pickRandomTarget]);

  if (!hasMounted) return null;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between p-8 overflow-hidden">
      <div className="w-full max-w-6xl flex justify-between items-start">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-rose-500 to-orange-400 bg-clip-text text-transparent">
              KIDS TYPING
            </h1>
            <p className="text-slate-400 font-medium">看键盘，学字母，快快打字！</p>
          </div>

          <div className="flex gap-2">
            {(["free", "A", "B", "C"] as const).map((mode) => (
              <Button
                key={mode}
                variant={practiceMode === mode ? "default" : "outline"}
                size="sm"
                className={cn(
                  "rounded-full px-6 transition-all font-bold",
                  practiceMode === mode
                    ? "bg-rose-600 hover:bg-rose-700 border-none shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                    : "bg-white/5 border-white/10 hover:bg-white/10 text-slate-400"
                )}
                onClick={() => {
                  setPracticeMode(mode);
                  setTargetKey(null);
                  setIsError(false);
                }}
              >
                {mode === "free" ? "自由练习" : (mode === "A" ? "随机练习" : `模式 ${mode}`)}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <StatCard
            icon={<Zap className="w-5 h-5 text-orange-400" />}
            label="打字速度 (WPM)"
            value={wpm}
            suffix="字/分"
          />
          <StatCard
            icon={<Trophy className="w-5 h-5 text-yellow-400" />}
            label="今日累计"
            value={totalCharsToday}
            suffix="字"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={practiceMode === "A" ? (targetKey?.label || "loading") : (lastChar + totalCharsToday)}
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{
              scale: isError ? [1, 1.05, 1] : 1,
              opacity: 1,
              y: 0,
              x: isError ? [0, -15, 15, -15, 15, 0] : 0 // Stronger horizontal shake
            }}
            exit={{ scale: 1.5, opacity: 0 }}
            className={cn(
              "text-[200px] font-black font-mono z-10 flex flex-col items-center gap-2 transition-colors duration-200",
              practiceMode === "A"
                ? (isError ? "text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" : "text-rose-500 drop-shadow-[0_0_30px_rgba(225,29,72,0.4)]")
                : "text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            )}
          >
            {practiceMode === "A" && targetKey ? (
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold uppercase tracking-[0.5em] text-rose-500/50 mb-4">请按下</span>
                <div className="flex items-baseline gap-4">
                  <span>{targetKey.label.toUpperCase()}</span>
                  {/^[a-zA-Z]$/.test(targetKey.label) && (
                    <span className="text-[120px] opacity-30">{targetKey.label.toLowerCase()}</span>
                  )}
                </div>
              </div>
            ) : (
              /^[a-zA-Z]$/.test(lastChar) ? (
                <div className="flex items-baseline gap-4">
                  <span>{lastChar.toUpperCase()}</span>
                  <span className="text-[120px] opacity-70">{lastChar.toLowerCase()}</span>
                </div>
              ) : (
                lastChar || "?"
              )
            )}
          </motion.div>
        </AnimatePresence>

        {isError && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white font-black text-2xl mt-4 z-20"
          >
            没按对哦，再试一次吧！
          </motion.p>
        )}
      </div>

      <div className="w-full flex flex-col items-center gap-4 pb-8">
        <KeyboardView
          activeKey={activeKey}
          targetKey={practiceMode === "A" ? targetKey?.code || null : null}
        />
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
