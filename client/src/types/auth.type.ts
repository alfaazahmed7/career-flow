export interface RegisterUserData {
    name: string,
    email: string,
    password: string
}

export interface RegisterUserResponse {
    success: boolean,
    message: string,
    token: string,
    user: {
        name: string,
        email: string
    }
}

export interface LoginUserData {
    email: string,
    password: string
}

export interface LoginUserResponse {
    success: boolean,
    message: string,
    token: string,
    user: {
        name: string,
        email: string
    }
}

export interface GetMeResponse {
    success: boolean,
    message: string,
    user: {
        name: string,
        email: string
    }
}

export interface logoutUserResponse {
    success: boolean,
    message: string,
}