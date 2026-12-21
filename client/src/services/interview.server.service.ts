import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateInterviewData, CreateInterviewResponse } from "@/types/interview.type";

export const createInterview = async (
    interviewData: CreateInterviewData
): Promise<CreateInterviewResponse> => {
    const token = await getToken();

    return apiRequest<CreateInterviewResponse>("/api/interviews/create", {
        method: "POST",
        headers: {
            authorization: `Bearer ${token}`
        },
        body: interviewData
    });
}