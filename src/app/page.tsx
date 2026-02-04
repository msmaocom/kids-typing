"use client";

import { useEffect, useState, useCallback } from "react";
import { KeyboardView } from "@/components/keyboard/keyboard-view";
import { useTypingStats } from "@/hooks/use-typing-stats";
import { KEYBOARD_LAYOUT, NUMPAD_ROWS, SEPARATOR_COLUMN } from "@/config/keyboard";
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
  const [practiceMode, setPracticeMode] = useState<"free" | "A" | "B">("B");
  const [targetKey, setTargetKey] = useState<{ code: string; label: string } | null>(null);
  const [isError, setIsError] = useState(false);
  const [consecutiveErrors, setConsecutiveErrors] = useState(0);
  const [crocSize, setCrocSize] = useState(1);
  const [isChumping, setIsChumping] = useState(false);
  const [crocCorrectCount, setCrocCorrectCount] = useState(0);
  const [crocThreshold, setCrocThreshold] = useState(10);
  const [crocColor, setCrocColor] = useState<"emerald" | "amber" | "rose" | "indigo" | "violet">("emerald");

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
    const allKeys = [...KEYBOARD_LAYOUT.flat(), ...NUMPAD_ROWS.flat(), ...SEPARATOR_COLUMN];
    const validKeys = allKeys.filter(k => k.label && k.label.length === 1);

    // Group 1: Letters (A-Z) and top-row number keys (Digit0-9) - 70%
    const mainKeys = validKeys.filter(k =>
      /^[a-zA-Z]$/.test(k.label) || /^Digit[0-9]$/.test(k.code)
    );

    // Group 2: Numpad digit keys (Numpad0-9) - 20%
    const numpadKeys = validKeys.filter(k =>
      /^Numpad[0-9]$/.test(k.code)
    );

    // Group 3: All other single-character symbols - 10%
    const symbolKeys = validKeys.filter(k =>
      !mainKeys.includes(k) && !numpadKeys.includes(k)
    );

    let random;
    let attempts = 0;

    do {
      const rng = Math.random();
      if (rng < 0.7 && mainKeys.length > 0) {
        random = mainKeys[Math.floor(Math.random() * mainKeys.length)];
      } else if (rng < 0.9 && numpadKeys.length > 0) {
        random = numpadKeys[Math.floor(Math.random() * numpadKeys.length)];
      } else if (symbolKeys.length > 0) {
        random = symbolKeys[Math.floor(Math.random() * symbolKeys.length)];
      } else {
        random = validKeys[Math.floor(Math.random() * validKeys.length)];
      }
      attempts++;
    } while (random.code === targetKey?.code && attempts < 10);

    setTargetKey({ code: random.code, label: random.label });
    speak(random.label);
    setIsError(false);
  }, [speak, targetKey]);

  useEffect(() => {
    if ((practiceMode === "A" || practiceMode === "B") && !targetKey) {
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

      if ((practiceMode === "A" || practiceMode === "B") && targetKey) {
        if (code === targetKey.code) {
          setIsError(false);
          setConsecutiveErrors(0);
          setLastChar(targetKey.label);
          recordKey(targetKey.label);
          playSuccessSound();

          if (practiceMode === "B") {
            setIsChumping(true);
            const newCount = crocCorrectCount + 1;

            if (newCount >= crocThreshold) {
              setCrocCorrectCount(0);
              setCrocThreshold(prev => prev + 10);
              setCrocSize(1);
              // Cycle through colors
              const colors: ("emerald" | "amber" | "rose" | "indigo" | "violet")[] = ["emerald", "amber", "rose", "indigo", "violet"];
              const currentIndex = colors.indexOf(crocColor);
              setCrocColor(colors[(currentIndex + 1) % colors.length]);

              confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ["#34d399", "#fbbf24", "#fb7185"]
              });
            } else {
              setCrocCorrectCount(newCount);
              // Diminishing returns: grows towards 2.2, slower at higher levels
              setCrocSize(prev => prev + (2.2 - prev) * (1 / crocThreshold));
            }

            setTimeout(() => setIsChumping(false), 500);
          } else {
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 }
            });
          }

          setTimeout(() => {
            pickRandomTarget();
          }, 600);
        } else {
          setIsError(true);
          const newErrorCount = consecutiveErrors + 1;

          if (newErrorCount >= 3) {
            // Skip after 3 errors
            setConsecutiveErrors(0);
            setTimeout(() => {
              pickRandomTarget();
            }, 500);
          } else {
            setConsecutiveErrors(newErrorCount);
          }

          if (practiceMode === "B") {
            // Shrink on error, but keep a reasonable floor
            setCrocSize(prev => Math.max(prev - 0.15, 0.8));
            // Penalty: reduce progress
            setCrocCorrectCount(prev => Math.max(0, prev - 1));
          }
          playErrorSound();
          // Reset error after a brief shake to allow repeat triggers for consecutive errors
          setTimeout(() => setIsError(false), 400);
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
  }, [recordKey, speak, totalCharsToday, playClickSound, practiceMode, targetKey, pickRandomTarget, consecutiveErrors]);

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
            {(["free", "A", "B"] as const).map((mode) => (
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
                {mode === "free" ? "自由练习" : (mode === "A" ? "随机练习" : "鳄鱼挑战")}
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
            key={practiceMode}
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{
              scale: isError ? [1, 1.05, 1] : 1,
              opacity: 1,
              y: 0,
              x: isError ? [0, -15, 15, -15, 15, 0] : 0
            }}
            transition={{
              scale: { type: "tween", duration: 0.3, times: [0, 0.5, 1] },
              x: { type: "tween", duration: 0.4 },
              default: { type: "spring", stiffness: 300, damping: 25 }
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
              <AnimatePresence mode="wait">
                <motion.div
                  key={targetKey.label}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-xl font-bold uppercase tracking-[0.5em] text-rose-500/50 mb-4">请按下</span>
                  <div className="flex items-baseline gap-4">
                    <span>{targetKey.label.toUpperCase()}</span>
                    {/^[a-zA-Z]$/.test(targetKey.label) && (
                      <span className="text-[120px] opacity-30">{targetKey.label.toLowerCase()}</span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : practiceMode === "B" && targetKey ? (
              <div className="w-full max-w-2xl flex flex-col items-center gap-12">
                <div className="flex flex-row items-center justify-center gap-16 relative">
                  {/* Crocodile */}
                  <motion.div
                    className="relative flex items-center justify-center shrink-0"
                    animate={{
                      scale: crocSize,
                      x: isChumping ? 120 : 0,
                      y: [0, -5, 0]
                    }}
                    transition={{
                      x: { type: "spring", stiffness: 400, damping: 20 },
                      y: { type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    {(() => {
                      const colorMap = {
                        emerald: { main: "bg-emerald-500", border: "border-emerald-600", dark: "bg-emerald-600", deep: "border-emerald-700" },
                        amber: { main: "bg-amber-500", border: "border-amber-600", dark: "bg-amber-600", deep: "border-amber-700" },
                        rose: { main: "bg-rose-500", border: "border-rose-600", dark: "bg-rose-600", deep: "border-rose-700" },
                        indigo: { main: "bg-indigo-500", border: "border-indigo-600", dark: "bg-indigo-600", deep: "border-indigo-700" },
                        violet: { main: "bg-violet-500", border: "border-violet-600", dark: "bg-violet-600", deep: "border-violet-700" }
                      };
                      const c = colorMap[crocColor];

                      return (
                        <div className="relative w-72 h-44 flex flex-col items-end justify-center">
                          {/* Upper Jaw */}
                          <motion.div
                            animate={{ rotate: isChumping ? 0 : -35 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className={cn("absolute top-0 right-0 w-64 h-24 rounded-[80px_120px_20px_20px] origin-bottom-left border-b-4 shadow-xl z-20 flex items-end justify-end pr-8 pb-1", c.main, c.border)}
                          >
                            <div className="absolute top-4 right-20 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-inner text-emerald-950">
                              <motion.div
                                animate={{ scaleY: [1, 0.1, 1], x: isError ? [0, -4, 4, 0] : 0 }}
                                transition={{ scaleY: { type: "tween", duration: 3, repeat: Infinity, repeatDelay: 2 }, x: { type: "tween", duration: 0.4 } }}
                                className="w-4 h-4 bg-black rounded-full"
                              />
                            </div>
                            <div className="flex gap-1.5">
                              {[1, 2, 3, 4].map(i => <div key={i} className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-white" />)}
                            </div>
                          </motion.div>

                          {/* Lower Jaw */}
                          <motion.div
                            animate={{ rotate: isChumping ? 0 : 15 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className={cn("absolute bottom-0 right-0 w-64 h-20 rounded-[20px_20px_120px_80px] origin-top-left border-t-4 shadow-2xl z-10 flex items-start justify-end pr-8 pt-1", c.main, c.border, c.deep)}
                          >
                            <div className="flex gap-1.5">
                              {[1, 2, 3, 4].map(i => <div key={i} className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[16px] border-b-white" />)}
                            </div>
                          </motion.div>

                          {/* Body */}
                          <div className={cn("absolute -left-12 top-10 w-32 h-24 rounded-full -z-10 shadow-lg border-b-[8px]", c.dark, c.deep)} />

                          {/* Tail */}
                          <motion.div
                            animate={{ rotate: [-15, -25, -15] }}
                            transition={{ type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className={cn("absolute -left-28 top-20 w-28 h-20 rounded-full origin-right -z-20", c.dark)}
                          />
                        </div>
                      );
                    })()}

                  </motion.div>

                  {/* Food (The Key) Swaps with AnimatePresence */}
                  <div className="w-32 h-32 flex items-center justify-center shrink-0">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={targetKey.label + (isError ? "-error" : "-ok")}
                        initial={{ x: 100, opacity: 0, scale: 0 }}
                        animate={{
                          x: isChumping ? -60 : 0,
                          opacity: isChumping ? 0 : 1,
                          scale: isChumping ? 0.3 : 1,
                          rotate: isError ? [0, 20, -20, 20, -20, 0] : 0
                        }}
                        exit={{ x: -100, opacity: 0, scale: 0 }}
                        transition={{
                          rotate: { type: "tween", duration: 0.4 },
                          default: { type: "spring", stiffness: 200, damping: 20 }
                        }}
                        className={cn(
                          "text-8xl font-black bg-white w-32 h-32 flex items-center justify-center rounded-[2rem] shadow-2xl border-4",
                          crocColor === "emerald" ? "text-emerald-500 border-emerald-500" :
                            crocColor === "amber" ? "text-amber-500 border-amber-500" :
                              crocColor === "rose" ? "text-rose-500 border-rose-500" :
                                crocColor === "indigo" ? "text-indigo-500 border-indigo-500" :
                                  "text-violet-500 border-violet-500",
                          isError && "border-rose-500 bg-rose-50 text-rose-900"
                        )}
                      >
                        {targetKey.label === " " ? "␣" : targetKey.label.toUpperCase()}
                      </motion.div>
                    </AnimatePresence>
                  </div>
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

        {isError && practiceMode !== "B" && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white font-black text-2xl mt-4 z-20"
          >
            {consecutiveErrors >= 2 ? "这个太难了，换下一个吧！" : "没按对哦，再试一次吧！"}
          </motion.p>
        )}
      </div>

      <div className="w-full flex flex-col items-center gap-2 pb-8">
        {practiceMode === "B" && (
          <div className="w-full max-w-4xl px-8 mb-2 flex flex-col items-center">
            <AnimatePresence>
              {isError && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-white font-black text-2xl mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
                >
                  {consecutiveErrors >= 2 ? "⚠ 这个太难了，跳过换下一个！" : "⚠ 没按对，进度回退了！"}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="w-full">
              <div className="flex justify-between items-end px-1 mb-1">
                <span className="text-lg font-black uppercase tracking-[0.1em] text-white">
                  鳄鱼进化进度
                </span>
                <span className="text-lg font-bold font-mono text-white">
                  {crocCorrectCount} <span className="mx-1">/</span> {crocThreshold}
                </span>
              </div>
              <div className="h-3 w-full bg-slate-900/80 rounded-full border border-slate-800 p-0.5 shadow-inner overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{
                    width: `${(crocCorrectCount / crocThreshold) * 100}%`,
                    backgroundColor:
                      crocColor === "emerald" ? "#10b981" :
                        crocColor === "amber" ? "#f59e0b" :
                          crocColor === "rose" ? "#f43f5e" :
                            crocColor === "indigo" ? "#6366f1" :
                              "#8b5cf6"
                  }}
                  className="h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                />
              </div>
            </div>
          </div>
        )}
        <KeyboardView
          activeKey={activeKey}
          targetKey={(practiceMode === "A" || practiceMode === "B") ? targetKey?.code || null : null}
          targetColor={practiceMode === "B" ? crocColor : "rose"}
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
