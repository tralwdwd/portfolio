import "./index.css";
import "@fontsource-variable/google-sans-flex";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app.tsx";

const root = document.getElementById("root")!;

createRoot(root).render(
    <StrictMode>
        <App/>
    </StrictMode>,
);
