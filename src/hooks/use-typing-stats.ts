import { useState, useEffect, useCallback, useRef } from "react";

export function useTypingStats() {
    const [totalCharsToday, setTotalCharsToday] = useState(0);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [sessionChars, setSessionChars] = useState(0);
    const [wpm, setWpm] = useState(0);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Initialize from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("typing_chars_today");
        if (saved) {
            setTotalCharsToday(parseInt(saved, 10));
        }

        // Check if it's a new day
        const lastDate = localStorage.getItem("typing_last_date");
        const today = new Date().toLocaleDateString();
        if (lastDate !== today) {
            localStorage.setItem("typing_last_date", today);
            localStorage.setItem("typing_chars_today", "0");
            setTotalCharsToday(0);
        }
    }, []);

    // Update WPM
    useEffect(() => {
        if (startTime && sessionChars > 0) {
            const interval = setInterval(() => {
                const elapsedMinutes = (Date.now() - startTime) / 60000;
                if (elapsedMinutes > 0) {
                    // Standard WPM: (chars / 5) / minutes
                    const currentWpm = Math.round((sessionChars / 5) / elapsedMinutes);
                    setWpm(currentWpm);
                }
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [startTime, sessionChars]);

    const recordKey = useCallback((key: string) => {
        // Only count printable characters or significant keys
        if (key.length === 1) {
            setSessionChars((prev) => prev + 1);
            setTotalCharsToday((prev) => {
                const newVal = prev + 1;
                localStorage.setItem("typing_chars_today", newVal.toString());
                return newVal;
            });

            if (!startTime) {
                setStartTime(Date.now());
            }
        }
    }, [startTime]);

    const resetSession = useCallback(() => {
        setStartTime(null);
        setSessionChars(0);
        setWpm(0);
    }, []);

    return {
        totalCharsToday,
        wpm,
        recordKey,
        resetSession,
    };
}
