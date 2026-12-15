import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateApplicationData, CreateApplicationResponse, getApplicationsByIdResponse } from "@/types/application.type";

export const createApplication = async (applicationData: CreateApplicationData): Promise<CreateApplicationResponse> => {
    const token = await getToken();

    return apiRequest<CreateApplicationResponse>('/api/applications/create', {
        method: 'POST',
        headers: {
            authorization: `Bearer ${token}`
        },
        body: applicationData
    });
}

export const getApplicationsById = async (query: string): Promise<getApplicationsByIdResponse> => {
    const token = await getToken();

    return apiRequest<getApplicationsByIdResponse>(`/api/applications/my-applications?${query}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}