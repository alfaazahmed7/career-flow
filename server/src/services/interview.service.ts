import { and, eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications, interviews } from "../drizzle/schema.js";
import AppError from "../utils/AppError.js";
import { CreateInterviewServiceData, UpdateInterviewServiceData } from "../types/interview.type.js";

export const createInterviewService = async (
    interviewData: CreateInterviewServiceData
) => {
    const [application] = await db.select()
        .from(applications)
        .where(
            and(
                eq(applications.id, interviewData.application_id),
                eq(applications.user_id, interviewData.user_id)
            )
        );

    if (!application) {
        throw new AppError("Application not found", 404);
    }

    const result = await db.insert(interviews)
        .values({
            user_id: interviewData.user_id,
            application_id: interviewData.application_id,
            type: interviewData.type,
            date: interviewData.date,
            time: interviewData.time,
            duration_minutes: interviewData.duration_minutes,
            location: interviewData.location,
            meeting_url: interviewData.meeting_url
        })
        .returning();

    const interview = result[0];
    return interview;
}


export const getMyInterviewsService = async (userId: string) => {
    const result = await db.select()
        .from(interviews)
        .where(
            eq(interviews.user_id, userId)
        );

    const myInterviews = result;
    return myInterviews;
}

export const updateInterviewService = async (
    interviewId: string,
    userId: string,
    data: UpdateInterviewServiceData
) => {
    const result = await db
        .update(interviews)
        .set({
            ...data,
            updated_at: new Date(),
        })
        .where(
            and(
                eq(interviews.id, interviewId),
                eq(interviews.user_id, userId)
            )
        )
        .returning();

    const updatedInterview = result[0];
    if (!updatedInterview) {
        throw new AppError("Interview not found", 404);
    }
    return updatedInterview;
}

export const deleteInterviewService = async (userId: string, interviewId: string) => {
    const result = await db.delete(interviews)
        .where(
            and(
                eq(interviews.user_id, userId),
                eq(interviews.id, interviewId)
            )
        )
        .returning({ id: interviews.id });

    const deletedInterview = result[0];
    if (!deletedInterview) {
        throw new AppError("Interview not found", 404);
    }
    return deletedInterview;
}

export const getInterviewByIdService = async (userId: string, interviewId: string) => {
    const result = await db.select()
        .from(interviews)
        .where(
            and(
                eq(interviews.id, interviewId),
                eq(interviews.user_id, userId)
            )
        );

    const interview = result[0];
    return interview;
}