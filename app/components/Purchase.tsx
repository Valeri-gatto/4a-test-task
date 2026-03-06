'use client'

import Exclamation from '@/public/icons/exclamation.svg';
import { useRef, useState } from "react";

export default function Purchase() {
    const [tosError, setTosError] = useState<boolean>(false);
    const checkbox = useRef<HTMLInputElement | null>(null);

    return (<>
        <div className="w-full lg:w-2/3 bg-custom-light-black rounded-2xl p-5 text-sm flex gap-4 items-center">
            <Exclamation className="w-4 h-6" />
            <p>Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц</p>
        </div>
        <label className={`flex items-center gap-4 ${tosError ? 'text-red-accent' : 'text-custom-gray'}`}>
            <input type="checkbox" name="checkbox" ref={checkbox} onChange={e => { if (e.target.checked) { setTosError(false) } }} />
            <p className="text-sm">Я согласен с <a className="underline cursor-pointer">офертой рекуррентных платежей</a> и <a className="underline cursor-pointer">Политикой конфиденциальности</a></p>
        </label>
        <button className="bg-yellow-accent text-xl px-6 py-3 w-full lg:w-2/5 text-black rounded-2xl text-center font-bold hover:animate-pulse focus:animate-pulse hover:font-extrabold transition-all delay-50 duration-125 ease-in-out cursor-pointer" onClick={() => { if (!checkbox.current?.checked) { setTosError(true) } }}>Купить</button>
        <p className="text-custom-gray text-xs">Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.</p>
    </>
    )
}