import { desc, eq } from "drizzle-orm";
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

export const getApplicationsByIdService = async (userId: string) => {
    const result = await db.select()
        .from(applications)
        .where(eq(applications.user_id, userId))
        .orderBy(desc(applications.created_at));

    const userApplications = result;
    return userApplications;
}