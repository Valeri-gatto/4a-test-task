"use client"

import { useState, useEffect } from "react";
import Star from "@/public/icons/star.svg";
import { criticalTimerValue, initialTimerValue } from "@/app/settings";

function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

export default function Header({ setTimerEnded }: { setTimerEnded: (x: boolean) => void }) {
    const [timeLeft, setTimeLeft] = useState(initialTimerValue);
    const isTimeCritical = timeLeft <= criticalTimerValue;
    const isTimeOver = timeLeft === 0;
    const starColor = isTimeCritical ? 'fill-red-accent' : 'fill-yellow-accent';

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                prev = Math.max(prev - 1, 0);
                if (prev === 0) {
                    setTimeout(() => { setTimerEnded(true) }, 0)
                    clearInterval(timer)
                }
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [setTimeLeft, setTimerEnded]);

    return (
        <header className="flex flex-col gap-1 md:gap-3 justify-between items-center bg-dark-green w-full p-3 sticky top-0 z-10">
            <p className="text-lg md:text-xl">Успейте открыть пробную неделю</p>
            <div className={`flex gap-1 justify-center items-center ${(isTimeCritical && !isTimeOver) ? 'animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]' : ''}`}>
                <Star className={`${starColor} w-4 h-auto`} />
                <span className={`font-raleway font-bold text-3xl md:text-4xl ${isTimeCritical ? 'text-red-accent' : 'text-yellow-accent'}`}>{formatTime(timeLeft)}</span>
                <Star className={`${starColor} w-4 h-auto`} />
            </div>
        </header>
    )
}