"use client";

import { useSettings } from "@/lib/settings-context";
import { type KeyRange } from "@/config/keyboard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, Keyboard, Check } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SettingsPage() {
    const { targetKeyRange, setTargetKeyRange } = useSettings();

    const ranges = [
        { id: "all", label: "全键盘", desc: "包含字母、数字和常用标点符号" },
        { id: "letters", label: "字母区", desc: "仅练习 A~Z 的字母" },
        { id: "numbers", label: "数字区 (上方)", desc: "练习键盘顶部的横向数字键" },
        { id: "numpad", label: "小键盘", desc: "针对带有数字小键盘的输入练习" },
        { id: "symbols", label: "标点符号", desc: "熟悉常用的标点符号位置" },
    ];

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 p-8">
            <div className="max-w-3xl mx-auto flex flex-col gap-8">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10">
                            <ArrowLeft className="w-6 h-6" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        全局练习设置
                    </h1>
                </div>

                <section className="bg-white/5 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <Keyboard className="w-6 h-6 text-emerald-400" />
                        <h2 className="text-xl font-bold">练习键位范围</h2>
                    </div>

                    <div className="grid gap-4">
                        {ranges.map((range) => (
                            <motion.div
                                key={range.id}
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                            >
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full h-auto p-6 justify-between rounded-2xl border-2 transition-all group",
                                        targetKeyRange === range.id
                                            ? "bg-emerald-600/20 border-emerald-500 text-white"
                                            : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-slate-400"
                                    )}
                                    onClick={() => setTargetKeyRange(range.id as KeyRange)}
                                >
                                    <div className="flex flex-col items-start gap-1">
                                        <span className={cn(
                                            "text-lg font-bold",
                                            targetKeyRange === range.id ? "text-emerald-400" : "text-slate-200"
                                        )}>
                                            {range.label}
                                        </span>
                                        <span className="text-sm opacity-60 font-medium">{range.desc}</span>
                                    </div>
                                    {targetKeyRange === range.id && (
                                        <div className="bg-emerald-500 rounded-full p-1 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                                            <Check className="w-5 h-5 text-white" />
                                        </div>
                                    )}
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <div className="flex justify-center mt-4 text-slate-500 text-sm font-medium italic">
                    * 设置将自动保存并应用到所有练习模式
                </div>
            </div>
        </main>
    );
}
