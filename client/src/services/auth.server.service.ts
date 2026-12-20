import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { GetMeResponse } from "@/types/auth.type";

export const getMe = async (): Promise<GetMeResponse> => {
    const token = await getToken();

    return apiRequest<GetMeResponse>('/api/auth/get-me', {
        headers: {
            authorization: `Bearer ${token}`
        },
    });
}