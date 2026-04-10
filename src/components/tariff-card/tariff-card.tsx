import { KeyboardEvent } from "react";
import { useAppDispatch, useAppSelector } from "~/hooks/store";
import { calcPercent } from "~/utils/calcPercent";
import { cn } from "~/utils/cn";
import { formatPrice } from "~/utils/formatPrice";

export interface TariffCardProps {
  className?: string;
  period: string;
  fullPrice: number;
  price: number;
  isBest?: boolean;
  text: string;
  isActive: boolean;
  onSelect: () => void;
  currency?: string;
}

export const TariffCard = (props: TariffCardProps) => {
  const {
    period,
    fullPrice,
    price,
    isBest,
    text,
    className,
    isActive,
    currency = "₽",
    onSelect,
  } = props;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  const isTimerFinish = useAppSelector((state) => state.isTimerFinish);

  const currentPrice = isTimerFinish ? formatPrice(fullPrice) : formatPrice(price);

  const isShowFullPrice = price !== fullPrice;
  const isShowTopPart = isBest || isShowFullPrice;

  const borderStyles =
    "before:duration-200 before:absolute before:left-0 before:-z-1 before:bg-card-background before:inset-0.5 before:card-squircle";

  return (
    <div
      className={cn(
        "cursor-pointer bg-primary-border flex gap-x-3.5 justify-between p-5 card-squircle items-center relative xs:pl-7.5 xs:pr-5.5 xs:py-5.5 sm:flex-col sm:gap-y-3 lg:gap-10 lg:pt-17.5 lg:px-4.5 lg:pb-8.5 hover:before:bg-card-hover-background focus-visible:before:bg-card-hover-background focus:outline-0",
        borderStyles,
        isActive && "bg-accent",
        isBest && "lg:flex-row lg:justify-center lg:pt-8.5 lg:pb-7.5",
        className
      )}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      data-component="tariff-card"
    >
      {isShowTopPart && (
        <div
          className={cn(
            "absolute top-0 right-7 flex items-center lg:w-full",
            isBest && "right-3.5",
            "lg:right-0"
          )}
        >
          {isShowFullPrice && (
            <div className="bg-discount text-4xs xs:text-2xs font-gilroy font-medium px-1.5 pt-1 pb-2 leading-[130%] discount-squircle lg:ml-12.5 lg:text-m lg:pt-2 lg:px-2 lg:pb-1">
              -{calcPercent(price, fullPrice)}%
            </div>
          )}
          {isBest && (
            <div className="ml-2 text-accent text-4xs xs:text-2xs xs:ml-3.5 lg:ml-auto lg:mr-5 lg:text-m lg:mt-2">
              хит!
            </div>
          )}
        </div>
      )}
      <div className={cn("", isBest && "lg:flex lg:flex-col lg:items-end")}>
        <div
          className={cn(
            "mb-3 leading-[110%] xs:text-xs xs:mb-4 lg:mb-7.5 xl:text-xl lg:text-center",
            isBest && "lg:mb-4"
          )}
        >
          {period}
        </div>
        <div
          className={cn(
            "text-3xl font-semibold leading-[100%] text-primary-text xs:text-5xl xl:text-7xl",
            isActive && "text-accent",
            isBest && "lg:text-right"
          )}
        >
          {currentPrice}&nbsp;{currency}
        </div>
        {isShowFullPrice && (
          <div
            className={cn(
              "justify-self-end text-full-price-text line-through text-3xs leading-[120%] xs:text-2xs xl:text-lg lg:pt-1 scale duration-500",
              isTimerFinish && "scale-0 h-0 w-0 p-0"
            )}
          >
            {formatPrice(fullPrice)}&nbsp;{currency}
          </div>
        )}
      </div>
      <p
        className={cn(
          "basis-30 leading-[130%] pt-2.5 text-3xs sm:basis-auto xl:text-2xs lg:max-w-82 lg:self-start lg:mb-auto lg:leading-[130%]",
          isBest && "lg:self-center lg:mb-0"
        )}
      >
        {text}
      </p>
    </div>
  );
};
