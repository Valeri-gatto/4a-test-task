'use client'

import { Suspense, use, useState } from "react";
import Form from 'next/form';
import Tariff from "@/app/components/Tariff";
import { ArticleProps } from "@/app/types/article_info";
import Loop from "@/public/icons/loop.svg";
import Purchase from "@/app/components/Purchase";

async function getData() {
    try {
        const res = await fetch('https://t-core.fit-hub.pro/Test/GetTariffs');
        if (!res.ok) {
            throw new Error(`Error ${res}` + `,  ${res.status}`);
        }
        const parse_data = await res.json() as ArticleProps[];
        return (parse_data.sort((a, b) => {
            if (a.is_best) {
                return -1
            }
            if (b.is_best) {
                return 1
            }
            return b.price - a.price
        }))
    } catch (error) {
        console.log('Failed to get data', error);
        return null
    }

}
const getDataP = getData();


export default function Tariffs() {
    const [chosenTariff, setChosenTariff] = useState<number | undefined>(undefined);
    const info = use(getDataP)

    function chooseTariff(tariff: number) {
        setChosenTariff((prevEl) => {
            console.log(chosenTariff, tariff);
            return prevEl === tariff ? undefined : tariff;
        })
    }

    return (
        <Form action='' className="flex flex-col gap-4 w-full sm:w-3/4 md:w-2/3 lg:w-full self-center">
            <Suspense fallback={<Loop className="mx-auto text-center animate-spin w-1/7 h-auto" />}>
                {info ? <>
                    <Tariff data={info[0]} onclick={() => chooseTariff(0)} isActive={chosenTariff === 0} isHeader />
                    <div className="flex flex-col lg:flex-row gap-3 *:flex-1">
                        {info.slice(1).map((el, idx) => <Tariff onclick={() => chooseTariff(idx + 1)} key={el.id} data={el} isActive={chosenTariff === idx + 1} />)}
                    </div>
                    <Purchase />
                </> : <h1 className="text-center text-2xl md:text-3xl">Ошибка&nbsp;сети, попробуйте&nbsp;снова</h1>}
            </Suspense>
        </Form>)
}