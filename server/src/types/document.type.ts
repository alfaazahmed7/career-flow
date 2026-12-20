export interface CreateDocumentData {
    userId: string
    name: string,
    type: 'resume' | 'cover_letter' | 'certificate' | 'portfolio' | 'other',
    file: Express.Multer.File
}