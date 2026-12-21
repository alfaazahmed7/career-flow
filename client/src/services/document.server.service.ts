import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { CreateDocumentData, CreateDocumentResponse, DeleteDocumentResponse, GetMyDocumentsResponse } from "@/types/document.type";

export const createDocument = async (documentData: CreateDocumentData): Promise<CreateDocumentResponse> => {
    const token = await getToken();

    const formData = new FormData();
    formData.append('name', documentData.name);
    formData.append('type', documentData.type);
    formData.append('file', documentData.file);

    return apiRequest<CreateDocumentResponse>('/api/documents/create', {
        method: 'POST',
        headers: {
            authorization: `Bearer ${token}`
        },
        body: formData
    });
}

export const getMyDocuments = async (): Promise<GetMyDocumentsResponse> => {
    const token = await getToken();

    return apiRequest<GetMyDocumentsResponse>('/api/documents/my-documents', {
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}

export const deleteDocument = async (documentId: string): Promise<DeleteDocumentResponse> => {
    const token = await getToken();

    return apiRequest<DeleteDocumentResponse>(`/api/documents/${documentId}`, {
        method: 'DELETE',
        headers: {
            authorization: `Bearer ${token}`
        }
    });
}