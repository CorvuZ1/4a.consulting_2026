"use client";

import { Fragment, ReactNode, useState } from "react";
import { cn } from "~/utils/cn";

export interface TariffListProps<T> {
  className?: string;
  items: T[];
  renderItem: ({
    item,
    index,
    isActive,
  }: {
    item: T;
    index: number;
    isActive: boolean;
  }) => ReactNode;
}

export const TariffList = <T,>(props: TariffListProps<T>) => {
  const { className, items, renderItem } = props;

  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-1.5 xs:gap-2 lg:grid-cols-3 lg:gap-3.5",
        className
      )}
      data-component="tariff-list"
    >
      {items.map((item, index) => (
        <div
          className="
            lg:first:col-span-full
          "
          onClick={() => setSelectedIndex(index)}
          key={index}
        >
          {renderItem({ item, index, isActive: index === selectedIndex })}
        </div>
      ))}
    </div>
  );
};
