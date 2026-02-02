"use client";

import { motion } from "framer-motion";
import { KEYBOARD_LAYOUT, NUMPAD_LAYOUT, KeyInfo } from "@/config/keyboard";
import { cn } from "@/lib/utils";

interface KeyboardViewProps {
    activeKey: string | null;
}

export function KeyboardView({ activeKey }: KeyboardViewProps) {
    return (
        <div className="bg-[#1a1d23] p-10 rounded-[3rem] shadow-[0_50px_120px_rgba(0,0,0,0.9)] border-[16px] border-[#13151a] scale-90 lg:scale-100 origin-bottom select-none relative">
            {/* Knob - Top Right */}
            <div className="absolute top-8 right-10 w-16 h-16 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border-[8px] border-[#13151a] shadow-2xl flex items-center justify-center group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-slate-800 shadow-inner border border-slate-700/50 relative overflow-hidden group-hover:rotate-90 transition-transform duration-700">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-500/20 rotate-45" />
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-500/20 -rotate-45" />
                    <div className="absolute top-0 left-1/2 w-[3px] h-full bg-slate-900/40" />
                    <div className="absolute top-0 right-0 p-1 bg-white/5 rounded-full" />
                </div>
            </div>

            <div className="flex gap-4 p-1">
                {/* Main Keyboard Section (Including Arrows and PgUp/PgDn) */}
                <div className="flex flex-col gap-2">
                    {KEYBOARD_LAYOUT.map((row, i) => (
                        <div key={i} className="flex gap-1.5 items-center">
                            {row.map((key) => (
                                <div key={key.code} className="flex items-center">
                                    <KeyComponent info={key} isActive={activeKey === key.code} />
                                    {key.gap && <div className="w-4" />}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Numpad Section */}
                <div className="flex flex-col gap-2 pt-[1px]">
                    {/* Row 0: Num, /, *, - */}
                    <div className="flex gap-1.5">
                        {NUMPAD_LAYOUT[0].map(key => (
                            <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                        ))}
                    </div>

                    <div className="flex gap-1.5">
                        <div className="flex flex-col gap-2">
                            {/* Rows 1-2 for Numpad 789, 456 */}
                            <div className="flex gap-1.5">
                                {NUMPAD_LAYOUT[1].slice(0, 3).map(key => (
                                    <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                                ))}
                            </div>
                            <div className="flex gap-1.5">
                                {NUMPAD_LAYOUT[2].map(key => (
                                    <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                                ))}
                            </div>
                        </div>
                        {/* Tall + Key */}
                        <KeyComponent info={NUMPAD_LAYOUT[1][3]} isActive={activeKey === NUMPAD_LAYOUT[1][3].code} height="h-[102px]" />
                    </div>

                    <div className="flex gap-1.5">
                        <div className="flex flex-col gap-2">
                            {/* Rows 3-4 for Numpad 123, 0. */}
                            <div className="flex gap-1.5">
                                {NUMPAD_LAYOUT[3].slice(0, 3).map(key => (
                                    <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                                ))}
                            </div>
                            <div className="flex gap-1.5">
                                {NUMPAD_LAYOUT[4].map(key => (
                                    <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                                ))}
                            </div>
                        </div>
                        {/* Tall Numpad Enter Key */}
                        <KeyComponent info={NUMPAD_LAYOUT[3][3]} isActive={activeKey === NUMPAD_LAYOUT[3][3].code} height="h-[102px]" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function KeyComponent({ info, isActive, height = "h-12" }: { info: KeyInfo; isActive: boolean; height?: string }) {
    const getWidth = (w: number | undefined) => {
        if (!w) return "w-12";
        if (w === 1.25) return "w-14";
        if (w === 1.5) return "w-16";
        if (w === 1.75) return "w-20";
        if (w === 2) return "w-24";
        if (w === 2.25) return "w-28";
        if (w === 6.25) return "w-[24.75rem]";
        return "w-12";
    };

    const getColor = (color: string | undefined) => {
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
            animate={{
                y: isActive ? 4 : 0,
                scale: isActive ? 0.98 : 1,
                boxShadow: isActive
                    ? "0px 0px 0px rgba(0,0,0,0)"
                    : "0px 6px 0px rgba(0,0,0,0.3)",
            }}
            initial={false}
            transition={{ type: "spring", stiffness: 600, damping: 30 }}
            className={cn(
                "flex flex-col items-center justify-center rounded-lg border-b-[6px] font-bold select-none transition-colors relative shadow-sm",
                height,
                getWidth(info.width),
                getColor(info.color),
                isActive && info.color === "red" && "bg-[#c43131]",
                isActive && info.color === "dark" && "bg-[#3d4655]",
                isActive && !info.color && "bg-[#f5f0e6]"
            )}
        >
            {info.subLabel && <span className="text-[9px] opacity-70 absolute top-1 left-2 leading-none">{info.subLabel}</span>}
            <span className={cn("tracking-tight block", info.label.length > 4 ? "text-[10px]" : "text-sm whitespace-nowrap")}>
                {info.label}
            </span>
        </motion.div>
    );
}
