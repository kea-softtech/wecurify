"use client";
import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    app: {
      primary: "#1a3c8b", // your app color
      color: "#ffffff", // light text color
      error: "#e53e3e", // red for errors
      gray: "#767980", // gray for labels and secondary text
      darkcolor: "#000000", // black for main text
    },
  },
});

export default theme;
