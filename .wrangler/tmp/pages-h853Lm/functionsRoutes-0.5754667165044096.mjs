import { onRequestPost as __api_agents_chat_ts_onRequestPost } from "/media/jeffer/5aab5a95-8290-d3f7-2e4f-8c27cc2d09a93/Jeferson-dev/functions/api/agents/chat.ts"

export const routes = [
    {
      routePath: "/api/agents/chat",
      mountPath: "/api/agents",
      method: "POST",
      middlewares: [],
      modules: [__api_agents_chat_ts_onRequestPost],
    },
  ]