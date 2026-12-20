import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateResourceData, CreateResourceResponse, GetMyResourcesResponse } from "@/types/resource.type";

export const createResource = async (resourceData: CreateResourceData): Promise<CreateResourceResponse> => {
    const token = await getToken();

    return apiRequest<CreateResourceResponse>('/api/resources/create', {
        method: 'POST',
        headers: {
            authorization: `Bearer ${token}`
        },
        body: resourceData
    });
}

export const getMyResources = async (): Promise<GetMyResourcesResponse> => {
    const token = await getToken();

    return apiRequest<GetMyResourcesResponse>('/api/resources/my-resources', {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}