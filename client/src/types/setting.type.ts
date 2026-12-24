export interface SettingsProfile {
    id: string;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface GetSettingsProfileResponse {
    success: boolean;
    message: string;
    profile: SettingsProfile;
}

export interface UpdateProfileData {
    name: string;
    email: string;
}

export interface UpdateProfileResponse {
    success: boolean;
    message: string;
    profile: SettingsProfile;
}

export interface ChangePasswordData {
    currentPassword: string;
    newPassword: string;
}

export interface ChangePasswordResponse {
    success: boolean;
    message: string;
}

export interface DeleteAccountData {
    currentPassword: string;
}

export interface DeleteAccountResponse {
    success: boolean;
    message: string;
}

export interface LogoutResponse {
    success: boolean;
    message: string;
}

export interface ServerActionResult {
    success: boolean;
    message: string;
}
