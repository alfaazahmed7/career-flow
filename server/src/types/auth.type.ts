export interface RegistrationServiceData {
    name: string,
    email: string,
    password: string
}

export interface LoginServiceData {
    email: string,
    password: string
}

export interface CustomJwtPayload {
    id: string,
    email?: string
}