import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@mantine/core/styles.css";
import "./index.css";
import App from "./App.tsx";
import { MantineProvider } from "@mantine/core";
import { theme, cssVariablesResolver } from "./theme/theme.ts";
import { BrowserRouter } from "react-router";
import { Logo } from "./components/logo/Logo.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver}>
      <BrowserRouter>
        <Logo />
        <App />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
);
