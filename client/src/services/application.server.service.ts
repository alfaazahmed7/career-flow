import { DeleteApplicationActionResult } from "@/app/dashboard/applications/actions";
import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateApplicationData, CreateApplicationResponse, DeleteApplicationResponse, GetApplicationByIdResponse, getMyApplicationsResponse, UpdateApplicationData, UpdateApplicationResponse } from "@/types/application.type";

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

export const getApplicationById = async (applicationId: string): Promise<GetApplicationByIdResponse> => {
    const token = await getToken();

    return apiRequest<GetApplicationByIdResponse>(`/api/applications/${applicationId}`, {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}

export const getMyApplications = async (query: string): Promise<getMyApplicationsResponse> => {
    const token = await getToken();

    return apiRequest<getMyApplicationsResponse>(`/api/applications/my-applications?${query}`, {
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

    return apiRequest<UpdateApplicationResponse>(`/api/applications/${applicationId}/edit`, {
        method: 'PATCH',
        headers: {
            authorization: `Bearer ${token}`
        },
        body: applicationData
    });
}

export const deleteApplication = async (applicationId: string): Promise<DeleteApplicationResponse> => {
    const token = await getToken();

    return apiRequest<DeleteApplicationResponse>(`/api/applications/${applicationId}/delete`, {
        method: 'DELETE',
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}