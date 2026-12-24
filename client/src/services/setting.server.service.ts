import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import type {
    ChangePasswordData,
    ChangePasswordResponse,
    DeleteAccountData,
    DeleteAccountResponse,
    GetSettingsProfileResponse,
    LogoutResponse,
    UpdateProfileData,
    UpdateProfileResponse,
} from "@/types/setting.type";

export const getSettingsProfile = async (): Promise<GetSettingsProfileResponse> => {
    const token = await getToken();

    return apiRequest<GetSettingsProfileResponse>('/api/setting/profile', {
        headers: {
            authorization: `Bearer ${token}`,
        },
    });
};

export const updateProfile = async (
    profileData: UpdateProfileData
): Promise<UpdateProfileResponse> => {
    const token = await getToken();

    return apiRequest<UpdateProfileResponse>('/api/setting/profile', {
        method: 'PATCH',
        headers: {
            authorization: `Bearer ${token}`,
        },
        body: profileData,
    });
};

export const changePassword = async (
    passwordData: ChangePasswordData
): Promise<ChangePasswordResponse> => {
    const token = await getToken();

    return apiRequest<ChangePasswordResponse>('/api/setting/password', {
        method: 'PATCH',
        headers: {
            authorization: `Bearer ${token}`,
        },
        body: passwordData,
    });
};

export const logoutUser = async (): Promise<LogoutResponse> => {
    const token = await getToken();

    return apiRequest<LogoutResponse>('/api/setting/logout', {
        method: 'POST',
        headers: {
            authorization: `Bearer ${token}`,
        },
    });
};

export const deleteAccount = async (
    accountData: DeleteAccountData
): Promise<DeleteAccountResponse> => {
    const token = await getToken();

    return apiRequest<DeleteAccountResponse>('/api/setting/account', {
        method: 'DELETE',
        headers: {
            authorization: `Bearer ${token}`,
        },
        body: accountData,
    });
};
