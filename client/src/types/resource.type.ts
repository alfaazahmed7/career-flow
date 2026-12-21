export interface CreateResourceData {
    name: string,
    url: string
}

export interface Resource {
    id: string,
    user_id: string,
    name: string,
    url: string,
    created_at: string
}

export interface CreateResourceResponse {
    success: boolean,
    message: string
    resource: Resource
}

export interface GetMyResourcesResponse {
    success: boolean,
    message: string,
    resources: Resource[]
}

export interface DeleteResourceResponse {
    success: boolean,
    message: string,
    resourceId: string
}