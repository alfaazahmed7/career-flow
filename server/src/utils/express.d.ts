import { CustomJwtPayload } from "../types/auth.type.ts";

declare global {
    namespace Express {
        interface Request {
            user?: CustomJwtPayload
        }
    }
}

export { };