import { apiRequest } from "@/lib/apiRequest";
import { getToken } from "@/lib/getToken";
import type {
    AnalyticsRange,
    GetJobSearchAnalyticsResponse,
} from "@/types/analytics.type";

export const getJobSearchAnalytics = async (
    range: AnalyticsRange,
    from?: string,
    to?: string
): Promise<GetJobSearchAnalyticsResponse> => {
    const token = await getToken();
    const params = new URLSearchParams({ range });

    if (range === "custom" && from && to) {
        params.set("from", from);
        params.set("to", to);
    }

    return apiRequest<GetJobSearchAnalyticsResponse>(
        `/api/analytics/job-search?${params.toString()}`,
        {
            headers: {
                authorization: `Bearer ${token}`,
            },
        }
    );
};