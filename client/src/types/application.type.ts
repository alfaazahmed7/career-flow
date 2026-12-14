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

export interface getApplicationsByIdResponse {
    success: boolean,
    message: string,
    applications: Application[]
}