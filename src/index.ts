import * as z from "zod";
import { Elysia } from "elysia";
import { identityRouter } from "./identity";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(
    openapi({
      path: "/openapi",
      documentation: {
        info: {
          title: "Identity Documentation",
          version: "1.0.0",
        },
      },
      mapJsonSchema: {
        zod: z.toJSONSchema,
      },
    }),
  )
  .get("/", () => "Home")
  .use(identityRouter)
  .listen(8000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export { app };
