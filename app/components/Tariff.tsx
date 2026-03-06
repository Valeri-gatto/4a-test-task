import { ArticleProps } from "@/app/types/article_info";
import { useContext, useEffect, useState } from "react";
import { TimerEndedContext } from "@/app/page";

const discountHidden = 0;
const showDiscount = 1;
const hideDiscount = 2;

export default function Tariff({ data, onclick, isActive, isHeader = false }: { data: ArticleProps, isHeader?: boolean, onclick: () => void, isActive: boolean }) {
    const timerEnded = useContext(TimerEndedContext);
    const [reveal, setReveal] = useState(false);
    useEffect(() => {
        setTimeout(() => { setReveal(true) }, 250)
    }, [setReveal]);


    let animationState = discountHidden;
    if (timerEnded) {
        animationState = hideDiscount;
    } else if (reveal) {
        animationState = showDiscount;
    }

    const textColor = data.is_best ? 'text-yellow-accent' : '';

    const discountPriceStates = [
        'transform-[translate(-80%,0)_skewX(-30deg)] opacity-0',
        'transform-none blur-none opacity-100 delay-500 duration-[3s]',
        'transform-[translate(0,-200%)_scale(1.4)] blur-md opacity-0 duration-[1.7s]',
    ]

    const fullPriceStates = [
        'transform-none decoration-transparent ' + textColor,
        'transform-[translate(0,70%)_scale(0.6)] text-custom-gray decoration-inherit',
        'transform-none decoration-transparent ' + textColor,
    ]

    const discountLabel = [
        'transform-[translate(0,-100%)] opacity-0',
        'transform-none blur-none opacity-100 delay-50 duration-[2s]',
        'transform-[translate(0,-100%)] blur-sm opacity-0 duration-[2s]',
    ]

    return (
        <button className={`cursor-pointer rounded-4xl ${data.is_best ? 'outline-yellow-accent outline-2' : 'outline-custom-gray outline'} ${isActive ? 'outline-3 bg-custom-black' : 'bg-custom-light-black'} hover:outline-3 hover:bg-custom-black focus:outline-3 focus:bg-custom-black transition-[background] duration-125 ease-in-out relative`} onClick={onclick}>
            <div className="absolute top-0 w-full flex px-10 justify-end lg:justify-between gap-5 overflow-hidden">
                <span className={`bg-red-accent py-1 px-2 rounded-b-lg self-start transition-[opacity,filter, transform] ${discountLabel[animationState]}`}>{`-${Math.ceil(100 - 100 * data.price / data.full_price)}%`}</span>
                {data.is_best && <span className="text-yellow-accent">хит!</span>}
            </div>
            <div className={`flex ${!isHeader ? 'flex-row lg:flex-col lg:justify-between lg:px-6 gap-y-5' : 'flex-row lg:px-15'} justify-between items-center py-8 px-7 sm:px-9 md:px-14 gap-x-5 md:gap-x-10 lg:gap-x-4 lg:flex-wrap h-full overflow-hidden`}>
                <div className={`${!isHeader ? 'lg:w-full' : 'max-w-1/2'} text-center`}>
                    <p className="text-lg whitespace-nowrap pb-1">{data.period}</p>
                    <div className="grid place-content-center grid-cols-1 grid-rows-1 *:row-start-1 *:col-start-1">
                        <span className={`${textColor} ${discountPriceStates[animationState]} whitespace-nowrap origin-right transition-[transform,opacity,filter] text-center font-semibold text-2xl md:text-3xl`}>{new Intl.NumberFormat("ru-RU").format(data.price)} ₽</span>
                        <span className={`${fullPriceStates[animationState]} whitespace-nowrap origin-right line-through duration-[3s,3s,2s] transition-[transform,color,text-decoration-color] text-center text-2xl md:text-3xl`}>{data.full_price} ₽</span>
                    </div>
                </div>
                <p className={`${!isHeader ? 'lg:max-w-full lg:text-start lg:min-h-10' : ''} self-center text-end max-w-1/2 text-[0.8rem]`}>{data.text}</p>
            </div>
        </button>
    )
}