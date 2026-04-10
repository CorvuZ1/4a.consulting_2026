"use client";

import { ChangeEvent, ReactNode } from "react";
import { cn } from "~/utils/cn";

export interface CheckboxProps {
  className?: string;
  text?: ReactNode;
  onChange: (checked: boolean) => void;
  checked: boolean;
  hasError?: boolean;
}

export const Checkbox = (props: CheckboxProps) => {
  const { className, text, onChange, checked, hasError } = props;

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  const checkMarkStyles = `
    before:block before:bg-app-background before:border-1 before:border-secondary-border before before:rounded-sm before:min-w-7.5 before:min-h-7.5 before:visible
    after:block after:invisible after:absolute after:-rotate-50 after:w-4.5 after:h-2.5 after:border-b-2 after:border-l-2 after:left-1.5 after:top-1.75 after:border-accent
  `;

  return (
    <div className={className} data-component="checkbox">
      <label className="cursor-pointer grid grid-cols-[30px_1fr] items-start gap-x-2.5 center text-tertiary-text text-5xs leading-[110%] underline-offset-3 lg:text-2xs">
        <input
          className={cn(
            "w-0 h-0 relative cursor-pointer",
            checkMarkStyles,
            hasError && "before:border-attention",
            checked && "after:visible"
          )}
          checked={checked}
          type="checkbox"
          onChange={onInputChange}
        />
        {text}
      </label>
    </div>
  );
};
