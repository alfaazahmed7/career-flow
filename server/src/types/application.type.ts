import { applications } from "../drizzle/schema.js";

export type createApplicationServiceData = typeof applications.$inferInsert;