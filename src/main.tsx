import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
const root = document.getElementById("root")!;
if (root.childElementCount) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
