const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL;
console.log(baseUrl);

type ApiRequestOptions = Omit<RequestInit, 'body'> & {
    body?: unknown;
}

export const apiRequest = async <T>(
    endpoint: string,
    options: ApiRequestOptions = {}
): Promise<T> => {
    if (!baseUrl) {
        throw new Error('NEXT_SERVER_URL is not configured');
    }

    const headers = new Headers(options.headers);

    const isFormData = options.body instanceof FormData;

    if (options.body !== undefined && !isFormData && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    const res = await fetch(`${baseUrl}${endpoint}`, {
        ...options,
        headers,
        credentials: options.credentials ?? 'include',
        body: options.body === undefined
            ? undefined
            : options.body instanceof FormData
                ? options.body
                : JSON.stringify(options.body)
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(
            data?.message || `Request failed with status ${res.status}`
        );
    }

    return data as T;
}