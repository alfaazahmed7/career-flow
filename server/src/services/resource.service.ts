import { and, desc, eq } from "drizzle-orm";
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
        .where(eq(resources.user_id, userId))
        .orderBy(desc(resources.created_at));

    const allResources = result;
    return allResources;
}

export const deleteResourceService = async (userId: string, resourceId: string) => {
    const result = await db.delete(resources)
        .where(
            and(
                (eq(resources.user_id, userId)),
                (eq(resources.id, resourceId))
            )
        ).returning({ deletedId: resources.id });

    const resource = result[0];
    return resource;
}