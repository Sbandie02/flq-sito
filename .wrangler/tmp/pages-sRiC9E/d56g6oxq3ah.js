// <define:__ROUTES__>
var define_ROUTES_default = {
  version: 1,
  include: ["/pannello", "/pannello/*"],
  exclude: []
};

// ../../../tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/pages-dev-pipeline.ts
import worker from "/home/claude/flq-sito/.wrangler/tmp/pages-sRiC9E/functionsWorker-0.9690486999587999.mjs";
import { isRoutingRuleMatch } from "/tmp/claude-0/-home-claude/d722eeec-8527-5b69-abaf-d243c3746f4f/scratchpad/wr/node_modules/wrangler/templates/pages-dev-util.ts";
export * from "/home/claude/flq-sito/.wrangler/tmp/pages-sRiC9E/functionsWorker-0.9690486999587999.mjs";
var routes = define_ROUTES_default;
var pages_dev_pipeline_default = {
  fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    for (const exclude of routes.exclude) {
      if (isRoutingRuleMatch(pathname, exclude)) {
        return env.ASSETS.fetch(request);
      }
    }
    for (const include of routes.include) {
      if (isRoutingRuleMatch(pathname, include)) {
        const workerAsHandler = worker;
        if (workerAsHandler.fetch === void 0) {
          throw new TypeError("Entry point missing `fetch` handler");
        }
        return workerAsHandler.fetch(request, env, context);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  pages_dev_pipeline_default as default
};
//# sourceMappingURL=d56g6oxq3ah.js.map
