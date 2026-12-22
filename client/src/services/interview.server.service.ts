import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateInterviewData, CreateInterviewResponse, GetMyInterviewsResponse, UpdateInterviewData, UpdateInterviewResponse, DeleteInterviewResponse, GetMyInterviewByIdResponse } from "@/types/interview.type";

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

export const getMyInterviews = async (query: string): Promise<GetMyInterviewsResponse> => {
    const token = await getToken();

    return apiRequest<GetMyInterviewsResponse>(`/api/interviews/my-interviews?${query}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}

export const updateInterview = async (
    interviewId: string,
    interviewData: UpdateInterviewData
): Promise<UpdateInterviewResponse> => {
    const token = await getToken();

    return apiRequest<UpdateInterviewResponse>(`/api/interviews/${interviewId}/edit`, {
        method: "PATCH",
        headers: {
            authorization: `Bearer ${token}`
        },
        body: interviewData
    });
}

export const deleteInterview = async (interviewId: string): Promise<DeleteInterviewResponse> => {
    const token = await getToken();

    return apiRequest<DeleteInterviewResponse>(`/api/interviews/${interviewId}/delete`, {
        method: "DELETE",
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}

export const getInterviewById = async (interviewId: string): Promise<GetMyInterviewByIdResponse> => {
    const token = await getToken();

    return apiRequest<GetMyInterviewByIdResponse>(`/api/interviews/${interviewId}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}