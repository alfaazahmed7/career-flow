import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import { GetDashboardOverviewResponse } from "@/types/overview.type";

export const getDashboardOverview = async (): Promise<GetDashboardOverviewResponse> => {
    const token = await getToken();

    return apiRequest<GetDashboardOverviewResponse>("/api/overview/dashboard", {
        headers: {
            authorization: `Bearer ${token}`,
        },
    });
};