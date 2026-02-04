"use client";

import { motion } from "framer-motion";
import { KEYBOARD_LAYOUT, NUMPAD_ROWS, SEPARATOR_COLUMN, KeyInfo } from "@/config/keyboard";
import { cn } from "@/lib/utils";

interface KeyboardViewProps {
    activeKey: string | null;
    targetKey?: string | null;
    targetColor?: "emerald" | "amber" | "rose" | "indigo" | "violet" | string;
}

export function KeyboardView({ activeKey, targetKey, targetColor = "rose" }: KeyboardViewProps) {
    return (
        <div className="bg-[#1a1d23] p-10 rounded-[3rem] shadow-[0_50px_120px_rgba(0,0,0,0.9)] border-[16px] border-[#13151a] scale-90 lg:scale-100 origin-bottom select-none relative">
            <div className="flex gap-2 p-1">
                {/* 1. Main Keyboard Section */}
                <div className="flex flex-col gap-2">
                    {KEYBOARD_LAYOUT.map((row, i) => (
                        <div key={i} className="flex gap-1.5 items-center">
                            {row.map((key) => (
                                <div key={key.code} className="flex items-center">
                                    <KeyComponent
                                        info={key}
                                        isActive={activeKey === key.code}
                                        isTarget={targetKey === key.code}
                                        targetColor={targetColor}
                                    />
                                    {key.gap && (
                                        <div className={cn(
                                            i === 0 ? (key.code === "Escape" ? "w-[3.3rem]" : "w-6") :
                                                (key.code === "ControlRight" || key.code === "ShiftRight") ? "w-[0.3rem]" : "w-4"
                                        )} />
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* 2. Separation Column */}
                <div className="flex flex-col gap-2">
                    <KeyComponent info={SEPARATOR_COLUMN[0]} isActive={activeKey === SEPARATOR_COLUMN[0].code} isTarget={targetKey === SEPARATOR_COLUMN[0].code} targetColor={targetColor} />
                    <KeyComponent info={SEPARATOR_COLUMN[1]} isActive={activeKey === SEPARATOR_COLUMN[1].code} isTarget={targetKey === SEPARATOR_COLUMN[1].code} targetColor={targetColor} />
                    <KeyComponent info={SEPARATOR_COLUMN[2]} isActive={activeKey === SEPARATOR_COLUMN[2].code} isTarget={targetKey === SEPARATOR_COLUMN[2].code} targetColor={targetColor} />
                    <div className="h-12" /> {/* Spacer */}
                    <div className="h-12" /> {/* Spacer */}
                    <KeyComponent info={SEPARATOR_COLUMN[3]} isActive={activeKey === SEPARATOR_COLUMN[3].code} isTarget={targetKey === SEPARATOR_COLUMN[3].code} targetColor={targetColor} />
                </div>

                {/* 3. Numpad Section (Grid Layout) */}
                <div className="grid grid-cols-4 grid-rows-6 gap-x-1.5 gap-y-1.5 pt-[1px] relative">
                    {/* Row 0 */}
                    <KeyComponent info={NUMPAD_ROWS[0][0]} isActive={activeKey === NUMPAD_ROWS[0][0].code} isTarget={targetKey === NUMPAD_ROWS[0][0].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[0][1]} isActive={activeKey === NUMPAD_ROWS[0][1].code} isTarget={targetKey === NUMPAD_ROWS[0][1].code} targetColor={targetColor} />
                    <div /> {/* Empty */}
                    <div /> {/* Empty */}

                    {/* Row 1 */}
                    <KeyComponent info={NUMPAD_ROWS[1][0]} isActive={activeKey === NUMPAD_ROWS[1][0].code} isTarget={targetKey === NUMPAD_ROWS[1][0].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[1][1]} isActive={activeKey === NUMPAD_ROWS[1][1].code} isTarget={targetKey === NUMPAD_ROWS[1][1].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[1][2]} isActive={activeKey === NUMPAD_ROWS[1][2].code} isTarget={targetKey === NUMPAD_ROWS[1][2].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[1][3]} isActive={activeKey === NUMPAD_ROWS[1][3].code} isTarget={targetKey === NUMPAD_ROWS[1][3].code} targetColor={targetColor} />

                    {/* Row 2 */}
                    <KeyComponent info={NUMPAD_ROWS[2][0]} isActive={activeKey === NUMPAD_ROWS[2][0].code} isTarget={targetKey === NUMPAD_ROWS[2][0].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[2][1]} isActive={activeKey === NUMPAD_ROWS[2][1].code} isTarget={targetKey === NUMPAD_ROWS[2][1].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[2][2]} isActive={activeKey === NUMPAD_ROWS[2][2].code} isTarget={targetKey === NUMPAD_ROWS[2][2].code} targetColor={targetColor} />
                    <div className="row-span-2">
                        <KeyComponent info={NUMPAD_ROWS[2][3]} isActive={activeKey === NUMPAD_ROWS[2][3].code} isTarget={targetKey === NUMPAD_ROWS[2][3].code} targetColor={targetColor} height="h-[102.96px]" />
                    </div>

                    {/* Row 3 */}
                    <KeyComponent info={NUMPAD_ROWS[3][0]} isActive={activeKey === NUMPAD_ROWS[3][0].code} isTarget={targetKey === NUMPAD_ROWS[3][0].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[3][1]} isActive={activeKey === NUMPAD_ROWS[3][1].code} isTarget={targetKey === NUMPAD_ROWS[3][1].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[3][2]} isActive={activeKey === NUMPAD_ROWS[3][2].code} isTarget={targetKey === NUMPAD_ROWS[3][2].code} targetColor={targetColor} />

                    {/* Row 4 */}
                    <KeyComponent info={NUMPAD_ROWS[4][0]} isActive={activeKey === NUMPAD_ROWS[4][0].code} isTarget={targetKey === NUMPAD_ROWS[4][0].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[4][1]} isActive={activeKey === NUMPAD_ROWS[4][1].code} isTarget={targetKey === NUMPAD_ROWS[4][1].code} targetColor={targetColor} />
                    <KeyComponent info={NUMPAD_ROWS[4][2]} isActive={activeKey === NUMPAD_ROWS[4][2].code} isTarget={targetKey === NUMPAD_ROWS[4][2].code} targetColor={targetColor} />
                    <div className="row-span-2">
                        <KeyComponent info={NUMPAD_ROWS[4][3]} isActive={activeKey === NUMPAD_ROWS[4][3].code} isTarget={targetKey === NUMPAD_ROWS[4][3].code} targetColor={targetColor} height="h-[103.92px]" />
                    </div>

                    {/* Row 5 */}
                    <div className="col-span-2 relative">
                        <KeyComponent info={NUMPAD_ROWS[5][0]} isActive={activeKey === NUMPAD_ROWS[5][0].code} isTarget={targetKey === NUMPAD_ROWS[5][0].code} targetColor={targetColor} customWidth="w-[102px]" />
                    </div>
                    <KeyComponent info={NUMPAD_ROWS[5][1]} isActive={activeKey === NUMPAD_ROWS[5][1].code} isTarget={targetKey === NUMPAD_ROWS[5][1].code} targetColor={targetColor} />
                </div>
            </div>
        </div>
    );
}

function KeyComponent({
    info,
    isActive,
    isTarget,
    targetColor = "rose",
    height = "h-12",
    customWidth
}: {
    info: KeyInfo;
    isActive: boolean;
    isTarget?: boolean;
    targetColor?: string;
    height?: string;
    customWidth?: string;
}) {
    const getWidth = (w: number | undefined) => {
        if (customWidth) return customWidth;
        if (!w) return "w-12";
        if (w === 1.25) return "w-14";
        if (w === 1.33) return "w-[3.99rem]";
        if (w === 1.5) return "w-16";
        if (w === 1.6) return "w-[4.8rem]";
        if (w === 1.75) return "w-20";
        if (w === 1.8) return "w-[5.4rem]";
        if (w === 2) return "w-24";
        if (w === 2.25) return "w-28";
        if (w === 5.25) return "w-[15.75rem]";
        if (w === 6.25) return "w-[18.75rem]";
        if (w === 6.5) return "w-[19.5rem]";
        if (w === 6.75) return "w-[20.25rem]";
        if (w === 7.5) return "w-[22.5rem]";
        if (w === 7.75) return "w-[23.25rem]";
        return "w-12";
    };

    const getColor = (color: string | undefined) => {
        if (isTarget) {
            switch (targetColor) {
                case "emerald":
                    return "bg-emerald-500 border-emerald-700 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)]";
                case "amber":
                    return "bg-amber-500 border-amber-700 text-white shadow-[0_0_15px_rgba(245,158,11,0.6)]";
                case "rose":
                    return "bg-rose-500 border-rose-700 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)]";
                case "indigo":
                    return "bg-indigo-500 border-indigo-700 text-white shadow-[0_0_15px_rgba(99,102,241,0.6)]";
                case "violet":
                    return "bg-violet-500 border-violet-700 text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]";
                default:
                    return "bg-rose-500 border-rose-700 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)]";
            }
        }
        switch (color) {
            case "red":
                return "bg-[#a82a2a] border-[#8a2222] text-white/90";
            case "dark":
                return "bg-[#2c333e] border-[#1e242c] text-slate-300";
            default:
                return "bg-[#ede7d9] border-[#d1ccbf] text-[#2c333e]";
        }
    };

    return (
        <motion.div
            animate={isTarget ? {
                scale: [1, 1.05, 1],
                opacity: [1, 0.8, 1],
            } : {
                y: isActive ? 4 : 0,
                scale: isActive ? 0.98 : 1,
                boxShadow: isActive
                    ? "0px 0px 0px rgba(0,0,0,0)"
                    : "0px 6px 0px rgba(0,0,0,0.3)",
            }}
            initial={false}
            transition={isTarget ? {
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
            } : {
                type: "spring",
                stiffness: 600,
                damping: 30
            }}
            className={cn(
                "flex flex-col items-center justify-center rounded-lg border-b-[6px] font-bold select-none transition-colors relative shadow-sm",
                height,
                getWidth(info.width),
                getColor(info.color),
                isActive && !isTarget && info.color === "red" && "bg-[#c43131]",
                isActive && !isTarget && info.color === "dark" && "bg-[#3d4655]",
                isActive && !isTarget && !info.color && "bg-[#f5f0e6]"
            )}
        >
            {info.subLabel && <span className="text-[9px] opacity-70 absolute top-1 left-2 leading-none">{info.subLabel}</span>}
            <span className={cn("tracking-tight block text-center px-1", info.label.length > 4 ? "text-[10px]" : "text-sm whitespace-nowrap")}>
                {info.label}
            </span>
            {isTarget && (
                <motion.div
                    layoutId="target-glow"
                    className="absolute inset-0 rounded-lg border-2 border-white/50 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                />
            )}
        </motion.div>
    );
}
