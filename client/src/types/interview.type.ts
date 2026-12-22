export type InterviewType = "hr" | "technical" | "screening" | "behavioral";

export interface CreateInterviewData {
    application_id: string;
    type: InterviewType;
    date: string;
    time: string;
    duration_minutes: number;
    meeting_url?: string;
    location?: string;
}

export interface CreateInterviewFormData {
    application_id: string;
    type: InterviewType | "";
    date: string;
    time: string;
    duration_minutes: string;
    meeting_url: string;
    location: string;
}

export interface InterviewApplication {
    id: string;
    title: string;
    company_name: string;
}

export interface Interview {
    id: string;
    application_id: string;
    type: InterviewType;
    date: string;
    time: string;
    duration_minutes: number;
    location: string | null;
    meeting_url: string | null;
    status: "scheduled" | "completed" | "cancelled" | "rescheduled";
    outcome: "pending" | "passed" | "failed";
    created_at: string;
    updated_at: string;
}

export interface CreateInterviewResponse {
    success: boolean;
    message: string;
    interview: Interview;
}

export interface GetMyInterviewsResponse {
    success: boolean;
    message: string;
    interviews: Interview[];
}

export interface InterviewPageProps {
    searchParams: Promise<{
        q?: string,
        sort?: string,
        order?: string
    }>
}

export interface InterviewListingItem extends Interview {
    company_name: string;
    job_title: string;
}

export interface UpdateInterviewData {
    type?: InterviewType;
    date?: string;
    time?: string;
    duration_minutes?: number;
    location?: string | null;
    meeting_url?: string | null;
    status?: "scheduled" | "completed" | "cancelled" | "rescheduled";
    outcome?: "pending" | "passed" | "failed";
}

export interface UpdateInterviewResponse {
    success: boolean;
    message: string;
    interview: Interview;
}

export interface DeleteInterviewResponse {
    success: boolean;
    message: string;
    interviewId: string;
}

export interface GetMyInterviewByIdResponse {
    success: boolean,
    message: string,
    interview: Interview
}