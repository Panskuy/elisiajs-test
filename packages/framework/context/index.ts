import { Request } from "../request";
import { Response } from "../response";

/**
 * Class Context acts as the bridge between Request and Response.
 * It is designed to be lightweight and immutable.
 */
export class Context {
  public readonly req: Request;
  public readonly res: Response;
  public readonly state: Record<string, any>;

  constructor(req: Request, res: Response, state: Record<string, any> = {}) {
    this.req = req;
    this.res = res;
    this.state = state;
  }
}
