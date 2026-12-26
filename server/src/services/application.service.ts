import { and, asc, count, desc, eq, ilike, or } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications } from "../drizzle/schema.js";
import { ApplicationStatus, createApplicationServiceData, UpdateApplicationInput } from "../types/application.type.js";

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

export const getApplicationByIdService = async (userId: string, applicationId: string) => {
    const result = await db.select()
        .from(applications)
        .where(
            and(
                eq(applications.user_id, userId),
                eq(applications.id, applicationId)
            )
        );

    const application = result[0];
    return application;
}

export const getMyApplicationsService = async (
    userId: string,
    search: string,
    sortBy: string,
    orderBy: string,
    page: number,
    limit: number,
    status?: ApplicationStatus
) => {
    // conditions
    const conditions = [
        eq(applications.user_id, userId)
    ];

    if (search) {
        const searchConditions = or(
            ilike(applications.title, `%${search}%`),
            ilike(applications.company_name, `%${search}%`)
        )

        if (searchConditions) {
            conditions.push(searchConditions);
        }
    }

    if (status) {
        conditions.push(
            eq(applications.current_status, status)
        );
    }

    // sorting columns
    const sortColumns = {
        created_at: applications.created_at,
        updated_at: applications.updated_at,
        title: applications.title,
        company_name: applications.company_name,
        date: applications.date
    };

    const sortColumn =
        sortColumns[sortBy as keyof typeof sortColumns] ??
        applications.date;

    const sortDirection =
        orderBy?.toUpperCase() === "ASC"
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

export const updateApplicationService = async (
    applicationId: string,
    userId: string,
    data: UpdateApplicationInput
) => {
    const result = await db
        .update(applications)
        .set({
            ...data,
            updated_at: new Date(),
        })
        .where(
            and(
                eq(applications.id, applicationId),
                eq(applications.user_id, userId)
            )
        )
        .returning();

    const updatedApplication = result[0];
    return updatedApplication;
};

export const deleteApplicationService = async (userId: string, applicationId: string) => {
    const result = await db.delete(applications)
        .where(
            and(
                eq(applications.user_id, userId),
                eq(applications.id, applicationId)
            )
        ).returning({ id: applications.id });

    const deletedApplication = result[0];
    console.log(deletedApplication, 'deletedApplication');
    return deletedApplication;
}