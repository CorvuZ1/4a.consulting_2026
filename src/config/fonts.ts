import { Montserrat, Raleway } from "next/font/google";
import localFont from "next/font/local";

export const fontMontserrat = Montserrat({
  subsets: ["cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const fontRaleway = Raleway({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-raleway",
});

export const fontGilroy = localFont({
  src: [
    {
      path: "../../public/fonts/gilroy/gilroy-medium.woff2",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-gilroy",
});
