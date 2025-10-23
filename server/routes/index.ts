import { eventHandler } from "h3"
import { readFile } from "node:fs/promises"

// Learn more: https://nitro.build/guide/routing
export default eventHandler(async (event) => {
  const html = await readFile("./index.html", "utf-8")

  return html
});
