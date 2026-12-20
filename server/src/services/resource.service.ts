import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { resources } from "../drizzle/schema.js";
import { CreateResourceData } from "../types/resource.type.js";

export const createResourceService = async (resourceData: CreateResourceData, userId: string) => {
    const result = await db.insert(resources)
        .values({
            ...resourceData,
            user_id: userId
        }).returning();

    const resource = result[0];
    return resource;
}

export const getMyResourcesService = async (userId: string) => {
    const result = await db.select()
        .from(resources)
        .where(eq(resources.user_id, userId));

    const allResources = result;
    return allResources;
}