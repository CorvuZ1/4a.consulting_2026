import "./globals.css";
import { ReactNode } from "react";
import { cn } from "~/utils/cn";
import { fontMontserrat, fontGilroy, fontRaleway } from "~/config/fonts";
import { StoreProvider } from "~/providers/store-provider";

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = (props: RootLayoutProps) => {
  return (
    <StoreProvider>
      <html lang="ru" className="h-full">
        <body
          className={cn(
            "antialiased font-montserrat font-normal leading-[100%] min-h-screen min-w-80 bg-app-background text-primary-text",
            fontMontserrat.variable,
            fontGilroy.variable,
            fontRaleway.variable
          )}
        >
          <main className="pb-5">{props.children}</main>
        </body>
      </html>
    </StoreProvider>
  );
};

export default RootLayout;
