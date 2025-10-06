import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/carousel/styles.css";
import App from "./App";
import React from "react";
import ReactDOM from "react-dom/client";
import { MantineProvider, createTheme } from "@mantine/core";
import type { MantineColorsTuple } from "@mantine/core"; // 👈 type-only import

import { Notifications } from "@mantine/notifications";
import "@fontsource-variable/inter/index.css";
import "./styles/fonts.scss";

const brand: MantineColorsTuple = [
  "#f7ffe9",
  "#efffd3",
  "#e7ffbd",
  "#ddff9f",
  "#d2fd81", // your accent
  "#b9f064",
  "#99d945",
  "#7ac22a",
  "#5aa40f",
  "#3b7c05",
];

const theme = createTheme({
  colors: { brand },
  primaryColor: "brand",
  primaryShade: { light: 4, dark: 4 },
  defaultRadius: "md",
  fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
  headings: {
    fontFamily:
      '"Cooper Hewitt", Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    sizes: {
      h1: { fontSize: "52px", fontWeight: "800", lineHeight: "1.05" },
      h2: { fontSize: "40px", fontWeight: "800", lineHeight: "1.1" },
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Notifications position="top-right" />
      <App />
    </MantineProvider>
  </React.StrictMode>
);
