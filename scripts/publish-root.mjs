// GitHub Pages serves this repo from its root, so the finished build is copied there from dist/.
import { cpSync, rmSync } from "node:fs";
rmSync("assets", { recursive: true, force: true });
cpSync("dist", ".", { recursive: true });
console.log("Copied dist/ to the repo root.");
