'use client'

import Image from "next/image";
import { createContext, useState } from "react";
import Header from "@/app/components/Header";
import Man from "@/public/imgs/img.png";
import Man_tablet from "@/public/imgs/img_tablet.png";
import Man_mobile from "@/public/imgs/img_mobile.png";
import Tariffs from "@/app/components/Tariffs";

export const TimerEndedContext = createContext(false);

export default function Home() {
    const [timerEnded, setTimerEnded] = useState(false);

    return (<>
        <Header setTimerEnded={setTimerEnded} />
        <TimerEndedContext value={timerEnded}>
            <main className="max-w-6/7 w-5xl mx-auto px-2 lg:px-4">
                <h1 className="font-bold text-lg md:text-2xl text-left py-3 md:py-5 lg:py-7">Выбери подходящий для себя <span className="text-yellow-accent">тариф</span></h1>
                <section className="flex flex-col lg:flex-row py-3 md:py-4 lg:py-7 gap-5 lg:gap-7">
                    <Image className="block md:hidden self-center -my-4" src={Man_mobile} alt="Mobile" priority />
                    <Image className="hidden md:block lg:hidden self-center -my-4" src={Man_tablet} alt="Tablet" priority />
                    <Image className="hidden lg:block self-center w-md" src={Man} alt="Desktop" priority />
                    <Tariffs />
                </section>
                <section className="border border-custom-gray rounded-2xl p-6 my-4 md:my-8 lg:my-10">
                    <p className="bg-custom-light-black border border-green-accent text-lg md:text-xl text-green-accent px-6 py-2 mb-6 rounded-full inline-block">гарантия возврата 30 дней</p>
                    <p className="text-gray-accent">Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.</p>
                </section>
            </main>
        </TimerEndedContext>
    </>
    )
}