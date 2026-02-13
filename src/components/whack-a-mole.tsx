"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Hammer } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState, forwardRef, useImperativeHandle } from "react";

interface WhackAMoleProps {
    targetKey: { code: string; label: string } | null;
    isError: boolean;
    consecutiveErrors: number;
    onFinishRound: (result: "hit" | "skip") => void;
}

export interface WhackAMoleHandle {
    triggerHit: () => void;
    triggerMiss: () => void;
}

export const WhackAMole = forwardRef<WhackAMoleHandle, WhackAMoleProps>(({
    targetKey,
    isError,
    consecutiveErrors,
    onFinishRound
}, ref) => {
    const [isHitting, setIsHitting] = useState(false);
    const [hitResult, setHitResult] = useState<"hit" | "miss" | null>(null);
    const [moleHoleIndex, setMoleHoleIndex] = useState(4); // Only one hole now, but let's keep it centered

    useImperativeHandle(ref, () => ({
        triggerHit: () => {
            setHitResult("hit");
            setIsHitting(true);
        },
        triggerMiss: () => {
            setHitResult("miss");
            setIsHitting(true);
        }
    }));

    return (
        <div className="relative w-full max-w-xl flex flex-col items-center justify-center py-4 overflow-visible">
            <div className="relative mb-8">
                {/* Optimized 3D Hole Design */}
                <div className="relative w-72 h-36">
                    {/* Outer Rim (The lip of the hole) */}
                    <div className="absolute inset-0 bg-slate-800/40 rounded-[100%/40%] border-b-8 border-slate-900/60 shadow-2xl" />
                    {/* Inner Depth (The black void) */}
                    <div className="absolute inset-2 bg-black/80 rounded-[100%/40%] shadow-[inset_0_10px_20px_rgba(0,0,0,0.8)] border-t-2 border-slate-950" />
                </div>

                {/* Mole & Label Container (Handles pop-up animation and bottom clipping) */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ clipPath: 'inset(-500px -500px 0px -500px)' }}
                >
                    <AnimatePresence mode="wait">
                        {targetKey && (
                            <motion.div
                                key={targetKey.code}
                                initial={{ y: 150 }}
                                animate={{ y: (isHitting && hitResult === "hit") ? 200 : 0 }}
                                exit={{ y: 150 }}
                                transition={{
                                    type: "spring",
                                    stiffness: (isHitting && hitResult === "hit") ? 500 : 300,
                                    damping: 30
                                }}
                                className="absolute inset-0 flex flex-col items-center justify-end"
                            >
                                {/* Clipping Wrapper (Only for the mole body) */}
                                <div className="absolute inset-0 overflow-hidden rounded-b-[100%/40%] flex flex-col items-center justify-end pb-4">
                                    {/* The Mole Object */}
                                    <motion.div
                                        animate={isError ? {
                                            x: [0, -5, 5, -5, 5, 0],
                                            rotate: [0, -10, 10, -10, 10, 0]
                                        } : {}}
                                        transition={{ duration: 0.4 }}
                                        className={cn(
                                            "w-48 h-48 bg-amber-700 rounded-t-full border-4 border-amber-900 flex items-center justify-center shadow-lg relative"
                                        )}
                                    >
                                        {/* Eyes */}
                                        <div className="absolute top-1/3 left-1/4 flex gap-10">
                                            <div className="w-4 h-4 bg-black rounded-full" />
                                            <div className="w-4 h-4 bg-black rounded-full" />
                                        </div>
                                        {/* Nose */}
                                        <div className="absolute top-1/2 w-4 h-3 bg-pink-400 rounded-full" />
                                    </motion.div>
                                </div>

                                {/* Character Label (Floating ABOVE the mole, always on top) */}
                                <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                                    <div className="text-9xl font-black text-rose-500 drop-shadow-[0_4px_15px_rgba(0,0,0,0.6)]">
                                        {targetKey.label.toUpperCase()}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Front part of the hole (Atmospheric shadow) */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent rounded-b-[100%/40%] pointer-events-none" />
            </div>

            {/* Hammer */}
            <AnimatePresence>
                {isHitting && (
                    <motion.div
                        initial={{
                            x: 0,
                            y: -150,
                            rotate: -45,
                            opacity: 0,
                            scale: 1.5
                        }}
                        animate={{
                            rotate: 20,
                            opacity: 1,
                            scale: 1
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.5,
                            transition: { duration: 0.2 }
                        }}
                        onAnimationComplete={() => {
                            setIsHitting(false);
                            if (hitResult === "hit" || consecutiveErrors >= 3) {
                                onFinishRound(hitResult === "hit" ? "hit" : "skip");
                            }
                        }}
                        className="absolute z-[100] pointer-events-none drop-shadow-2xl top-1/4"
                    >
                        <div className="relative">
                            <Hammer className="w-32 h-32 text-slate-300 fill-slate-700 stroke-2" />
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1.5, opacity: 1 }}
                                className="absolute inset-0 bg-white/40 rounded-full blur-xl -z-10"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
});

WhackAMole.displayName = "WhackAMole";
