export interface CreateDocumentData {
    name: string,
    type: 'resume' | 'cover_letter' | 'certificate' | 'portfolio' | 'other',
    file: File
}

export interface Document {
    id: string,
    user_id: string,
    name: string,
    type: string,
    file_path: string,
    original_file_name: string,
    mime_type: string,
    file_size: number,
    created_at: string
}

export interface DocumentResponse extends Document {
    file_url: string
}

export interface CreateDocumentResponse {
    success: boolean,
    message: string,
    document: Document
}

export interface GetMyDocumentsResponse {
    success: boolean,
    message: string,
    documents: DocumentResponse[]
}

export interface DeleteDocumentResponse {
    success: boolean,
    message: string,
    documentId: string
}