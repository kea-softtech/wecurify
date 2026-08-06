"use client";
import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    app: {
      primary: "#1a3c8b", // your app color 1a3c8b
      color: "#ffffff", // light text color
      error: "#e53e3e", // red for errors
      gray: "#767980", // gray for labels and secondary text
      darkcolor: "#000000", // black for main text
      hoverColor: "#F7FAFC", //  gray for hover state
    },
  },
});

export default theme;
