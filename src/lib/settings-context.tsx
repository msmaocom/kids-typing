"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { type KeyRange } from "@/config/keyboard";

interface SettingsContextType {
    targetKeyRange: KeyRange;
    setTargetKeyRange: (range: KeyRange) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
    const [targetKeyRange, setTargetKeyRangeState] = useState<KeyRange>("all");

    // Load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem("targetKeyRange") as KeyRange;
        if (saved && ["all", "letters", "numbers", "numpad", "symbols"].includes(saved)) {
            setTargetKeyRangeState(saved);
        }
    }, []);

    const setTargetKeyRange = (range: KeyRange) => {
        setTargetKeyRangeState(range);
        localStorage.setItem("targetKeyRange", range);
    };

    return (
        <SettingsContext.Provider value={{ targetKeyRange, setTargetKeyRange }}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
}
