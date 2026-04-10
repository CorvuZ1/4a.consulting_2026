"use client";

import Image from "next/image";
import { Warning } from "../warning/warning";
import { Checkbox } from "../checkbox/checkbox";
import { Button } from "../button/button";
import { TariffCard } from "../tariff-card/tariff-card";
import { TariffList } from "../tariff-list/tariff-list";
import { cn } from "~/utils/cn";
import { useState } from "react";

export interface TariffFormProps {
  className?: string;
}
const itemsA = [
  {
    period: "Навсегда",
    price: 5990,
    fullPrice: 18990,
    text: "Для тех, кто хочет всегда быть в форме и поддерживать здоровье",
    isBest: true,
  },
  {
    period: "Навсегда",
    price: 1990,
    fullPrice: 1890,
    text: "Всегда быть в форме",
    isBest: false,
  },
  {
    period: "Навсегда",
    price: 5990,
    fullPrice: 18990,
    text: "Всегда быть в формеВсегда быть",
    isBest: false,
  },
  {
    period: "Навсегда",
    price: 5990,
    fullPrice: 18990,
    text: "Всегда быть в форме",
    isBest: false,
  },
];
export const TariffForm = (props: TariffFormProps) => {
  const { className } = props;

  const [data, setData] = useState<any>({
    tariff: 0,
    agreement: false,
  });

  const changeCheckbox = (checked: boolean) => {
    setData((prev) => ({ ...prev, agreement: checked }));
  };

  const changeTariff = (index: number) => {
    setData((prev) => ({ ...prev, tariff: index }));
  };

  return (
    <form
      className={cn(
        "md:grid md:grid-cols-[380px_1fr] md:gap-x-22 lg:items-center",
        className
      )}
      data-component="tariff-form"
    >
      <Image
        className="w-25 mx-auto xs:w-31.25 md:w-95"
        src="/images/man.png"
        width={380}
        height={767}
        priority
        alt="Мужчина спортивного телосложения"
      />
      <div>
        <TariffList
          className="mb-2.5 xs:mb-3 lg:mb-5"
          items={itemsA}
          renderItem={({ item, index }) => (
            <TariffCard
              className="h-full"
              onSelect={() => changeTariff(index)}
              {...item}
              isActive={data.tariff === index}
            />
          )}
        />
        <Warning className="mb-4 xs:mb-6 max-w-125 lg:mb-7.5">
          <p>
            Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат,
            чем за 1 месяц
          </p>
        </Warning>
        <Checkbox
          onChange={changeCheckbox}
          className="mb-4 xs:mb-5"
          checked={data.agreement}
          text={
            <p className="max-w-135">
              Я согласен с{" "}
              <a href="#" className="underline">
                офертой рекуррентных платежей
              </a>{" "}
              и{" "}
              <a href="#" className="underline">
                Политикой конфиденциальности
              </a>
            </p>
          }
        />
        <Button className="mb-2.5 xs:mb-5 sm:max-w-88 lg:mb-3.5">Купить</Button>
        <p className="text-quaternary-text text-6xs leading-[120%] lg:text-3xs">
          Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных
          средств для получения пожизненного доступа к приложению. Пользователь
          соглашается, что данные кредитной/дебетовой карты будут сохранены для
          осуществления покупок дополнительных услуг сервиса в случае желания
          пользователя.
        </p>
      </div>
    </form>
  );
};
