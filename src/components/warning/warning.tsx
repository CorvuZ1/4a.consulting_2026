import { ReactNode } from "react";
import { cn } from "~/utils/cn";
import { Icon } from "~/components/icon/icon";

export interface WarningProps {
  className?: string;
  children: ReactNode;
}

export const Warning = (props: WarningProps) => {
  const { className, children } = props;

  return (
    <div
      className={cn(
        "flex bg-warning-background py-3.5 pl-5.25 pr-7.25 rounded-2xl text-5xs leading-[130%] lg:py-4.5 lg:px-5 lg:text-2xs lg:pl-8",
        className
      )}
      data-component="warning"
    >
      <Icon
        width={3}
        height={17}
        className="shrink-0 text-accent mr-4 mt-1"
        name="exclamation-mark"
      />
      {children}
    </div>
  );
};
