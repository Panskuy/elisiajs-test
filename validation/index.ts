import { Context } from "../context";
import { Middleware } from "../middleware";
import { ZodSchema } from "zod";

/**
 * Interface ValidationSchema defines Zod schemas to validate request parameters,
 * query parameters, and the request body.
 */
export interface ValidationSchema {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

/**
 * Request Validation Middleware Factory.
 * Validates request data against the provided Zod schemas.
 * In case of failure, automatically responds with 400 Bad Request.
 */
export function validate(schema: ValidationSchema): Middleware {
  return async (ctx: Context, next) => {
    try {
      // 1. Validate Path Parameters
      if (schema.params) {
        const parsed = await schema.params.parseAsync(ctx.req.params);
        // Replace dynamic params with validated values
        Object.assign(ctx.req.params, parsed);
      }

      // 2. Validate Query Parameters
      if (schema.query) {
        const parsed = await schema.query.parseAsync(ctx.req.query);
        // Replace query parameters with validated values
        Object.assign(ctx.req.query, parsed);
      }

      // 3. Validate Request Body
      if (schema.body) {
        const bodyData = await ctx.req.body();
        const parsed = await schema.body.parseAsync(bodyData);
        // Inject validated data into Context State safely
        ctx.state.body = parsed;
      }

      await next();
    } catch (err: any) {
      // Return detailed JSON response with 400 Bad Request status
      ctx.res.status(400).json({
        error: "Bad Request",
        message: "Validasi input data gagal",
        details: err.errors || err.message,
      });
    }
  };
}
