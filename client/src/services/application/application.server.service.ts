import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateApplicationData, CreateApplicationResponse, getApplicationsByIdResponse, GetApplicationByIdResponse, UpdateApplicationData, UpdateApplicationResponse } from "@/types/application.type";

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

export const getApplicationById = async (
    applicationId: string
): Promise<GetApplicationByIdResponse> => {
    const token = await getToken();

    return apiRequest<GetApplicationByIdResponse>(`/api/applications/${applicationId}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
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

export const updateApplication = async (
    applicationId: string,
    applicationData: UpdateApplicationData
): Promise<UpdateApplicationResponse> => {
    const token = await getToken();

    return apiRequest(`/api/applications/${applicationId}/edit`, {
        method: 'PATCH',
        headers: {
            authorization: `Bearer ${token}`
        },
        body: applicationData
    });
}