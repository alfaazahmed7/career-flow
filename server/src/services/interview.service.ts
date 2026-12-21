import { and, eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { applications, interviews } from "../drizzle/schema.js";
import AppError from "../utils/AppError.js";
import { CreateInterviewServiceData } from "../types/interview.type.js";

export const createInterviewService = async (
    userId: string,
    interviewData: CreateInterviewServiceData
) => {
    const [application] = await db.select()
        .from(applications)
        .where(
            and(
                eq(applications.id, interviewData.application_id),
                eq(applications.user_id, userId)
            )
        );

    if (!application) {
        throw new AppError("Application not found", 404);
    }

    const result = await db.insert(interviews)
        .values({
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
