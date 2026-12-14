import { db } from "../config/db.js";
import { applications } from "../drizzle/schema.js";
import { createApplicationServiceData } from "../types/application.type.js";

export const createApplicationService = async (userId: string, applicationData: createApplicationServiceData) => {

    const result = await db.insert(applications)
        .values({
            ...applicationData,
            user_id: userId
        })
        .returning();

    const application = result[0];
    return application;
}