import { WebSocketServer, WebSocket } from "ws";
import { handler } from "./handlers/index.js";

const PORT = 8000;

const wss = new WebSocketServer({
  port: PORT,
});

wss.on("connection", (ws: WebSocket) => {
  ws.on("message", (data: { type: string; json: object }) => {
    data = JSON.parse(data.toString());
    handler(data, ws);
  });
});
