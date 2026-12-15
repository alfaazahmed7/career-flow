import { and, asc, count, desc, eq, ilike, or } from "drizzle-orm";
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

export const getApplicationsByIdService = async (
    userId: string,
    search: string,
    sortBy: string,
    orderBy: string,
    page: number,
    limit: number
) => {
    // conditions
    const conditions = [];

    if (userId) {
        conditions.push(
            eq(applications.user_id, userId)
        )
    }

    if (search) {
        conditions.push(
            or(
                ilike(applications.title, `%${search}%`),
                ilike(applications.company_name, `%${search}%`)
            )
        );
    }

    // sorting columns
    const sortColumns = {
        created_at: applications.created_at,
        title: applications.title,
        cmppany_name: applications.company_name
    }

    const sortColumn = sortColumns[sortBy as keyof typeof sortColumns] ??
        applications.created_at;

    // sort direction
    const sortDirection = orderBy === 'ASC'
        ? asc(sortColumn)
        : desc(sortColumn);

    // where condition
    const whereCondition = and(...conditions);

    // pagination
    const offset = (page - 1) * limit;

    const result = await db.select()
        .from(applications)
        .where(whereCondition)
        .orderBy(sortDirection)
        .limit(limit)
        .offset(offset);

    // fetch total count
    const countResult = await db.select({ total: count() })
        .from(applications)
        .where(whereCondition);

    // pagination metadata
    const totalApplications = countResult[0].total;
    const totalPages = Math.ceil(totalApplications / limit);

    const userApplications = result;
    return {
        userApplications,
        pagination: {
            currentPage: page,
            pageSize: limit,
            totalApplications,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1
        }
    }
}