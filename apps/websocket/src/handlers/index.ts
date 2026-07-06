import type { WebSocket } from "ws";

export const handler = (
  data: { type: string; json: object },
  ws: WebSocket,
) => {
  ws.send(JSON.stringify(data));
};
