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
export declare function validate(schema: ValidationSchema): Middleware;
