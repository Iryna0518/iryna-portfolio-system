import { Geologica, IBM_Plex_Mono, Manrope } from "next/font/google";

export const geologica = Geologica({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geologica",
});

export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const fontVariables = `${geologica.variable} ${manrope.variable} ${plexMono.variable}`;
