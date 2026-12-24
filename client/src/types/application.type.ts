export interface CreateApplicationData {
    title: string,
    company_name: string,
    job_type: 'full_time' | 'part_time' | 'internship' | 'contract',
    workplace_type: 'on_site' | 'remote' | 'hybrid',
    current_status: 'applied' | 'shortlisted' | 'rejected' | 'offered' | 'interview_scheduled' | 'interview_completed',
    date: string,
    url?: string
}

export interface Application {
    id: string;
    user_id: string;
    title: string;
    company_name: string;
    job_type: 'full_time' | 'part_time' | 'internship' | 'contract';
    workplace_type: 'on_site' | 'remote' | 'hybrid';
    current_status:
    | 'applied'
    | 'shortlisted'
    | 'rejected'
    | 'offered'
    | 'interview_scheduled'
    | 'interview_completed';
    url: string | null;
    date: string;
    created_at: string;
    updated_at: string;
}

export interface CreateApplicationResponse {
    success: boolean;
    message: string;
    application: Application
}

export interface getMyApplicationsResponse {
    success: boolean,
    message: string,
    userApplications: Application[],
    pagination: {
        currentPage: number;
        pageSize: number;
        totalApplications: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    }
}

export interface ApplicationPageProps {
    searchParams: Promise<{
        q?: string,
        sort?: string,
        status?: string
    }>
}

export interface UpdateApplicationData extends Partial<CreateApplicationData> { };

export type UpdateApplicationResponse = CreateApplicationResponse;

export interface GetApplicationByIdResponse {
    success: boolean,
    message: string,
    application: Application
}

export interface DeleteApplicationResponse {
    success: boolean,
    message: string,
    applicationId: string
}