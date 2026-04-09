import { cn } from "~/utils/cn";

export interface GuaranteeProps {
  className?: string;
}

export const Guarantee = (props: GuaranteeProps) => {
  const { className } = props;

  const borderStyles =
    "before:absolute before:left-0 before:-z-1 before:bg-app-background before:inset-0.25 before:card-squircle";

  return (
    <div
      className={cn(
        "relative card-squircle bg-primary-border p-3.25 lg:p-5",
        borderStyles,
        className
      )}
      data-component="guarantee"
    >
      <div className="bg-warning-background relative inline-block border border-guarantee py-3 px-4 text rounded-[30px] max-w-73.5 mb-2.5 text-guarantee xs:text-xs xs:py-2.5 lg:py-4 lg:px-7.5 lg:max-w-fit lg:mb-7.5 lg:text-2xl">
        гарантия возврата 30 дней
      </div>
      <p className="text-4xs text-secondary-text leading-[130%] xs:text-3xs lg:text-lg">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже
        через 4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней c
        момента покупки, если ты не получишь видимых результатов.
      </p>
    </div>
  );
};
