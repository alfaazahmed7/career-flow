import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateApplicationData, CreateApplicationResponse } from "@/types/application.type";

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