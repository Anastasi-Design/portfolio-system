import { Jersey_25, JetBrains_Mono } from "next/font/google";

export const jersey25 = Jersey_25({
  variable: "--font-jersey",
  weight: "400",
  // У Jersey 25 немає субсету cyrillic — українські символи цим шрифтом
  // показуються запасним шрифтом, це обмеження самого шрифту.
  subsets: ["latin"],
});

export const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
});
