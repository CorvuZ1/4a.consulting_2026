import { HTMLAttributes, ReactNode } from "react";
import { cn } from "~/utils/cn";

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const Button = (props: ButtonProps) => {
  const { className, children, ...rest } = props;

  const animationStyles = "";

  return (
    <button
      className={cn(
        "hover:scale-105 duration-200 cursor-pointer py-4 px-2.5 leading-[130%] w-full button-squircle text-xs text-button-text font-bold animate-button-flashing xs:py-5 lg:text-sm focus:bg-accent-flash focus:scale-[1.02] focus:animate-none",
        animationStyles,
        className
      )}
      data-component="button"
      {...rest}
    >
      {children}
    </button>
  );
};
