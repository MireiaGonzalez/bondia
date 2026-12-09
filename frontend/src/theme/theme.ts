import { createTheme, type CSSVariablesResolver } from "@mantine/core";

export const theme = createTheme({
  colors: {
    sage: [
      "#F2F7F1",
      "#E5EFE2",
      "#DCE8D8",
      "#BDD3B6",
      "#A0BD97",
      "#82A67A",
      "#688D60",
      "#52734C",
      "#405B3B",
      "#30452C",
    ],
  },
  primaryColor: "sage",
  primaryShade: 7,
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  defaultRadius: "md",
  other: {
    cloud: "#F6F7F3",
    sunlight: "#E8C587",
    sky: "#DCE4EF",
    lilac: "#E5DCEB",
    forest: "#34473E",
  },
});

export const cssVariablesResolver: CSSVariablesResolver = (theme) => ({
  variables: {
    "--bondia-color-cloud": theme.other.cloud,
    "--bondia-color-sunlight": theme.other.sunlight,
    "--bondia-color-sky": theme.other.sky,
    "--bondia-color-lilac": theme.other.lilac,
    "--bondia-color-forest": theme.other.forest,
  },
  light: {
    "--mantine-color-text": "var(--bondia-color-forest)",
  },
  dark: {},
});
