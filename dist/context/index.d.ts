import { Request } from "../request";
import { Response } from "../response";
/**
 * Class Context acts as the bridge between Request and Response.
 * It is designed to be lightweight and immutable.
 */
export declare class Context {
    readonly req: Request;
    readonly res: Response;
    readonly state: Record<string, any>;
    constructor(req: Request, res: Response, state?: Record<string, any>);
}
