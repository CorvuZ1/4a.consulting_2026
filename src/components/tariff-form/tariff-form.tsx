"use client";

import Image from "next/image";
import { Warning } from "~/components/warning/warning";
import { Checkbox } from "~/components/checkbox/checkbox";
import { Button } from "~/components/button/button";
import { TariffCard } from "~/components/tariff-card/tariff-card";
import { TariffList } from "~/components/tariff-list/tariff-list";
import { cn } from "~/utils/cn";
import { SubmitEvent, use, useEffect, useMemo, useState } from "react";
import { TariffResponse } from "~/services/tariffs";
import { useSendSelectedTariffMutation } from "~/store/api/tariff-api";

export interface TariffFormProps {
  className?: string;
  tariffsPromise: Promise<TariffResponse[]>;
}

export const TariffForm = (props: TariffFormProps) => {
  const { className, tariffsPromise } = props;
  const [sendSelectedTariff] = useSendSelectedTariffMutation();

  const tariffs = use(tariffsPromise);

  useEffect(() => {
    alert("В api дублируется id тарифов");
  }, []);

  const sortedTariffs = useMemo(() => {
    return [...tariffs].sort((a, b) => {
      if (a.is_best && !b.is_best) return -1;
      if (!a.is_best && b.is_best) return 1;
      return 0;
    });
  }, [tariffs]);

  const [data, setData] = useState<{
    tariff: string;
    agreement: boolean;
  }>(() => {
    return {
      tariff: sortedTariffs[0].id,
      agreement: false,
    };
  });
  const [isDirty, setIsDirty] = useState<boolean>(false);

  const changeCheckbox = (checked: boolean) => {
    setData((prev) => ({ ...prev, agreement: checked }));
  };

  const changeTariff = (id: string) => {
    setData((prev) => ({ ...prev, tariff: id }));
  };

  const sendData = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsDirty(true);

    if (data.agreement) {
      sendSelectedTariff(data);
    }
  };

  return (
    <form
      className={cn(
        "md:grid md:grid-cols-[380px_1fr] md:gap-x-22 lg:items-center",
        className
      )}
      onSubmit={sendData}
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
          items={sortedTariffs}
          renderItem={({ item, index }) => (
            <TariffCard
              key={index}
              className={cn("h-full", item.is_best && "col-span-full")}
              onSelect={() => changeTariff(item.id)}
              isActive={data.tariff === item.id}
              period={item.period}
              fullPrice={item.full_price}
              price={item.price}
              text={item.text}
              isBest={item.is_best}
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
          hasError={!data.agreement && isDirty}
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
