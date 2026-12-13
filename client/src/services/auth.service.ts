import { apiRequest } from "@/lib/apiRequest";
import { LoginUserData, LoginUserResponse, logoutUserResponse, RegisterUserData, RegisterUserResponse } from "@/types/auth.type";

export const registerUser = async (
    registrationData: RegisterUserData
): Promise<RegisterUserResponse> => {
    return apiRequest<RegisterUserResponse>('/api/auth/register', {
        method: 'POST',
        credentials: 'include',
        body: registrationData
    });
}

export const loginUser = async (
    loginData: LoginUserData
): Promise<LoginUserResponse> => {
    return apiRequest<LoginUserResponse>('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        body: loginData
    });
}

export const logoutUser = async (): Promise<logoutUserResponse> => {
    return apiRequest<logoutUserResponse>('/api/auth/logout');
}