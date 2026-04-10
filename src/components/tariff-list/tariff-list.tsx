"use client";

import { ReactNode, useState } from "react";
import { cn } from "~/utils/cn";

export interface TariffListProps<T> {
  className?: string;
  items: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => ReactNode;
}

export const TariffList = <T,>(props: TariffListProps<T>) => {
  const { className, items, renderItem } = props;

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
          key={index}
        >
          {renderItem({ item, index })}
        </div>
      ))}
    </div>
  );
};
