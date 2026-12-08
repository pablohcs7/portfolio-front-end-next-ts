import { extendTheme } from "@chakra-ui/react";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/fira-code/wght.css";

export const theme = extendTheme({
  fonts: {
    body: "Manrope Variable, sans-serif",
    heading: "Space Grotesk Variable, sans-serif",
    mono: "Fira Code Variable, monospace",
  },
  colors: {
    primary: "#C778DD",
    secondary: "#B8BDCA",
    customBackground: "#101319",
  },
  styles: {
    global: {
      body: { background: "#101319", color: "#F3F0F5" },
    },
  },
});
