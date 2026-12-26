import "./story/story.css";
import { openStorage } from "./engine/index.js";
import { createApp } from "./story/app.js";

createApp(document.querySelector("#app"), openStorage());

if ("serviceWorker" in navigator && import.meta.env.PROD)
  window.addEventListener("load", () => void navigator.serviceWorker.register("./sw.js").catch(() => {}));
