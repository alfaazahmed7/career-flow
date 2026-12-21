import { interviews } from "../drizzle/schema.js";

export type CreateInterviewServiceData = typeof interviews.$inferInsert;
