import { onRequestPost as __pannello_api_vetrina_js_onRequestPost } from "/home/claude/flq-sito/functions/pannello/api/vetrina.js"
import { onRequest as __pannello_api_vetrina_js_onRequest } from "/home/claude/flq-sito/functions/pannello/api/vetrina.js"
import { onRequest as ___middleware_js_onRequest } from "/home/claude/flq-sito/functions/_middleware.js"

export const routes = [
    {
      routePath: "/pannello/api/vetrina",
      mountPath: "/pannello/api",
      method: "POST",
      middlewares: [],
      modules: [__pannello_api_vetrina_js_onRequestPost],
    },
  {
      routePath: "/pannello/api/vetrina",
      mountPath: "/pannello/api",
      method: "",
      middlewares: [],
      modules: [__pannello_api_vetrina_js_onRequest],
    },
  {
      routePath: "/",
      mountPath: "/",
      method: "",
      middlewares: [___middleware_js_onRequest],
      modules: [],
    },
  ]