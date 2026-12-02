import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-900.css";
import "./style.css";
hydrateRoot(document.getElementById("root")!, <App />);
