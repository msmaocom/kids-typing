"use client";

import { motion } from "framer-motion";
import { KEYBOARD_LAYOUT, NUMPAD_LAYOUT, SEPARATOR_COLUMN, KeyInfo } from "@/config/keyboard";
import { cn } from "@/lib/utils";

interface KeyboardViewProps {
    activeKey: string | null;
}

export function KeyboardView({ activeKey }: KeyboardViewProps) {
    return (
        <div className="bg-[#1a1d23] p-10 rounded-[3rem] shadow-[0_50px_120px_rgba(0,0,0,0.9)] border-[16px] border-[#13151a] scale-90 lg:scale-100 origin-bottom select-none relative">
            <div className="flex gap-2 p-1">
                {/* 1. Main Keyboard Section */}
                <div className="flex flex-col gap-2">
                    {KEYBOARD_LAYOUT.map((row, i) => (
                        <div key={i} className="flex gap-1.5 items-center">
                            {row.map((key) => (
                                <div key={key.code} className="flex items-center">
                                    <KeyComponent info={key} isActive={activeKey === key.code} />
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

                {/* 2. Separation Column (Delete, PgUp, PgDn, ArrowRight) */}
                <div className="flex flex-col gap-2">
                    {SEPARATOR_COLUMN.map((key) => (
                        <div key={key.code} className="flex items-center">
                            {key.label ? (
                                <KeyComponent info={key} isActive={activeKey === key.code} />
                            ) : (
                                <div className="w-12 h-12" /> // Empty space
                            )}
                        </div>
                    ))}
                </div>

                {/* 3. Numpad Section (Column based) */}
                <div className="flex gap-1.5">
                    {/* Col 1 */}
                    <div className="flex flex-col gap-2">
                        {NUMPAD_LAYOUT[0].map(key => (
                            <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} customWidth={key.code === "Numpad0" ? "w-[102px]" : undefined} />
                        ))}
                    </div>
                    {/* Col 2 */}
                    <div className="flex flex-col gap-2">
                        {NUMPAD_LAYOUT[1].map(key => (
                            <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                        ))}
                        <div className="h-12" /> {/* alignment spacer for 0 wide key */}
                    </div>
                    {/* Col 3 */}
                    <div className="flex flex-col gap-2">
                        <div className="h-12" /> {/* row 0 spacer if no key */}
                        {NUMPAD_LAYOUT[2].map(key => (
                            <KeyComponent key={key.code} info={key} isActive={activeKey === key.code} />
                        ))}
                    </div>
                    {/* Col 4 (Tall Keys) */}
                    <div className="flex flex-col gap-2">
                        <div className="h-12" /> {/* row 0 spacer */}
                        <KeyComponent info={NUMPAD_LAYOUT[3][0]} isActive={activeKey === NUMPAD_LAYOUT[3][0].code} />
                        <KeyComponent info={NUMPAD_LAYOUT[3][1]} isActive={activeKey === NUMPAD_LAYOUT[3][1].code} height="h-[102px]" />
                        <KeyComponent info={NUMPAD_LAYOUT[3][2]} isActive={activeKey === NUMPAD_LAYOUT[3][2].code} height="h-[102px]" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function KeyComponent({
    info,
    isActive,
    height = "h-12",
    customWidth
}: {
    info: KeyInfo;
    isActive: boolean;
    height?: string;
    customWidth?: string;
}) {
    const getWidth = (w: number | undefined) => {
        if (customWidth) return customWidth;
        if (!w) return "w-12";
        if (w === 1.25) return "w-14";
        if (w === 1.5) return "w-16";
        if (w === 1.6) return "w-[4.8rem]";
        if (w === 1.75) return "w-20";
        if (w === 1.8) return "w-[5.4rem]";
        if (w === 2) return "w-24";
        if (w === 2.25) return "w-28";
        if (w === 5.25) return "w-[15.75rem]";
        if (w === 6.25) return "w-[18.75rem]";
        if (w === 6.75) return "w-[20.25rem]";
        if (w === 7.5) return "w-[22.5rem]";
        if (w === 7.75) return "w-[23.25rem]";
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
            <span className={cn("tracking-tight block text-center px-1", info.label.length > 4 ? "text-[10px]" : "text-sm whitespace-nowrap")}>
                {info.label}
            </span>
        </motion.div>
    );
}
