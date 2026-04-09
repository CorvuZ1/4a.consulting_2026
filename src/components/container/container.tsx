import { ReactNode } from "react";
import { cn } from "~/utils/cn";

export interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export const Container = (props: ContainerProps) => {
  const { className, children } = props;

  return (
    <div
      className={cn("mx-auto px-4 max-w-336 w-full lg:max-w-312", className)}
      data-component="container"
    >
      {children}
    </div>
  );
};
