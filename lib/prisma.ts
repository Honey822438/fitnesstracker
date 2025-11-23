/**
 * Lazily require @prisma/client and export a singleton Prisma client.
 * If @prisma/client is missing or fails to initialize, export a stub proxy
 * that returns safe defaults so server routes don't crash at import time.
 *
 * Remove the stub by installing @prisma/client and running `npx prisma generate`.
 */

declare global {
  // allow storing prisma singleton on globalThis in dev to avoid duplicates
  // eslint-disable-next-line no-var
  var __prisma__: any | undefined;
}

function makeStubProxy() {
  // returns a proxy that returns defaults for common prisma methods used in routes
  const methodHandler = {
    get(_target: any, prop: string) {
      // return async functions for method calls (e.g. count, findMany, aggregate, create, deleteMany, findUnique)
      return async (..._args: any[]) => {
        if (prop === "count") return 0;
        if (prop === "findMany") return [];
        if (prop === "findUnique") return null;
        if (prop === "create") return null;
        if (prop === "createMany") return null;
        if (prop === "deleteMany") return null;
        if (prop === "update") return null;
        if (prop === "aggregate") {
          // common aggregate shape used in code
          return { _sum: { calories: 0 } };
        }
        // fallback: return null or empty
        return null;
      };
    },
  };

  // top-level proxy for models: e.g. prisma.workoutLog.count(...)
  return new Proxy(
    {},
    {
      get(_t, prop: string) {
        // Return a model-level proxy whose methods are handled above
        return new Proxy({}, methodHandler);
      },
    }
  );
}

let prisma: any = undefined;

if (globalThis.__prisma__) {
  prisma = globalThis.__prisma__;
} else {
  try {
    // use require to avoid static ES import at top-level (which would crash if module missing)
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();
    if (process.env.NODE_ENV !== "production") {
      globalThis.__prisma__ = prisma;
    }
  } catch (err) {
    // Prisma client isn't available — log and provide stubbed functionality
    // This allows routes to continue running and return fallback values instead of causing a server crash.
    // Install @prisma/client and run `npx prisma generate` to use a real DB client.
    // eslint-disable-next-line no-console
    console.warn(
      "[lib/prisma] @prisma/client not available or failed to initialize. Using stub fallback. Install @prisma/client and run `npx prisma generate` for full DB support.",
      err instanceof Error ? err.message : err
    );
    prisma = makeStubProxy();
    // don't set globalThis.__prisma__ for stub to avoid masking real client after install,
    // but in dev it's acceptable to set it — choose not to, so reloading picks up real client when installed.
  }
}

export default prisma;
