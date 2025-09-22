import { z } from "zod";
import { Elysia } from "elysia";

const idDTO = z.object(
  {
    mobile: z.string().nonempty({ error: "Is required!" }),
    name: z.string(),
  },
  {
    error() {
      return "Expected value to be an object";
    },
  },
);

const identityRouter = new Elysia({ prefix: "/api/identity" })
  .guard({
    body: idDTO,
  })
  //   .onError(({ code, error }) => {
  //     let errorMessage: (string | undefined)[] = [];
  //     // if (code === "VALIDATION") return error.all.find((x) => x.summary);
  //     if (code === "VALIDATION") {
  //       // biome-ignore lint/suspicious/useIterableCallbackReturn: <explanation>
  //       error.all.forEach((x) => errorMessage.push(x.summary));
  //       console.log(errorMessage);
  //       return errorMessage;
  //     }
  //   })
  .get("/", "Hello Identity")
  .post("/", ({ body }) => body, {
  
    response: idDTO,
  });

export { identityRouter };
