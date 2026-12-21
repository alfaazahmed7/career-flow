import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateResourceData, CreateResourceResponse, DeleteResourceResponse, GetMyResourcesResponse } from "@/types/resource.type";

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

export const deleteResource = async (resourceId: string): Promise<DeleteResourceResponse> => {
    const token = await getToken();

    return apiRequest<DeleteResourceResponse>(`/api/resources/${resourceId}`, {
        method: 'DELETE',
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}