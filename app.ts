// Import h3 as npm dependency
import { createApp, createRouter, defineEventHandler, eventHandler, createEventStream } from "h3";
import { readFile } from "node:fs/promises";

// Create an app instance
export const app = createApp();

// Create a new router and register it in app
const router = createRouter();
app.use(router);

// Add a new route that matches GET requests to / path
router.get(
  "/",
  defineEventHandler(async (event) => {
    const html = await readFile("./index.html", "utf-8");
    event.node.res.setHeader('Content-Type', 'text/html');

    return html;
  }),
);

router.get(
  "/main.js",
  defineEventHandler(async (event) => {
    const script = await readFile("./main.js", "utf-8");
    event.node.res.setHeader('Content-Type', 'application/javascript');

    return script;
  }),
);

router.get(
  "/sse",
  eventHandler((event) => {
    const eventStream = createEventStream(event);

    // Send a message every second
    const interval = setInterval(async () => {
      await eventStream.push("Hello world");
    }, 1000);

    // cleanup the interval when the connection is terminated or the writer is closed
    eventStream.onClosed(() => {
      console.log("💀 Closed connection");
      clearInterval(interval);
    });

    return eventStream.send();
  }),
);