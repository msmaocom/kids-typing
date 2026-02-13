"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, forwardRef, useImperativeHandle, useCallback } from "react";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";

interface CrocodileChallengeProps {
    targetKey: { code: string; label: string } | null;
    isError: boolean;
    consecutiveErrors: number;
    onFinishRound: () => void;
}

export interface CrocodileHandle {
    triggerHit: () => void;
    triggerMiss: () => void;
    getColor: () => string;
}

export const CrocodileChallenge = forwardRef<CrocodileHandle, CrocodileChallengeProps>(({
    targetKey,
    isError,
    consecutiveErrors,
    onFinishRound
}, ref) => {
    const [crocSize, setCrocSize] = useState(1);
    const [isChumping, setIsChumping] = useState(false);
    const [crocCorrectCount, setCrocCorrectCount] = useState(0);
    const [crocThreshold, setCrocThreshold] = useState(10);
    const [crocColor, setCrocColor] = useState<"emerald" | "amber" | "rose" | "indigo" | "violet">("emerald");

    useImperativeHandle(ref, () => ({
        triggerHit: () => {
            setIsChumping(true);
            const newCount = crocCorrectCount + 1;

            if (newCount >= crocThreshold) {
                setCrocCorrectCount(0);
                setCrocThreshold(prev => prev + 10);
                setCrocSize(1);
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
                setCrocSize(prev => prev + (2.2 - prev) * (1 / crocThreshold));
            }

            setTimeout(() => {
                setIsChumping(false);
                onFinishRound();
            }, 500);
        },
        triggerMiss: () => {
            setCrocSize(prev => Math.max(prev - 0.15, 0.8));
            setCrocCorrectCount(prev => Math.max(0, prev - 1));
        },
        getColor: () => crocColor
    }));

    return (
        <div className="w-full flex flex-col items-center">
            <div className="flex flex-col items-center justify-center min-h-[400px] w-full relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px]" />

                <div className="w-full max-w-2xl flex flex-col items-center gap-12 z-10">
                    <div className="flex flex-row items-center justify-center gap-16 relative">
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
                                        <motion.div
                                            animate={{ rotate: isChumping ? 0 : 15 }}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            className={cn("absolute bottom-0 right-0 w-64 h-20 rounded-[20px_20px_120px_80px] origin-top-left border-t-4 shadow-2xl z-10 flex items-start justify-end pr-8 pt-1", c.main, c.border, c.deep)}
                                        >
                                            <div className="flex gap-1.5">
                                                {[1, 2, 3, 4].map(i => <div key={i} className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[16px] border-b-white" />)}
                                            </div>
                                        </motion.div>
                                        <div className={cn("absolute -left-12 top-10 w-32 h-24 rounded-full -z-10 shadow-lg border-b-[8px]", c.dark, c.deep)} />
                                        <motion.div
                                            animate={{ rotate: [-15, -25, -15] }}
                                            transition={{ type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                            className={cn("absolute -left-28 top-20 w-28 h-20 rounded-full origin-right -z-20", c.dark)}
                                        />
                                    </div>
                                );
                            })()}
                        </motion.div>

                        <div className="w-32 h-32 flex items-center justify-center shrink-0">
                            <AnimatePresence mode="wait">
                                {targetKey && (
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
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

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
        </div>
    );
});

CrocodileChallenge.displayName = "CrocodileChallenge";
