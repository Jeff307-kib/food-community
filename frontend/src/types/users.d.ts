export interface AuthenticationResponse {
    success: true,
    message: string,
    data: User,
}

export interface User {
    id: string,
    name: string,
    email: string,
    profile_url: string | null,
    bio: string | null,
}

export interface UserMutationResponse {
    success: true,
    message: string,
}

export interface LoginUser {
    email: string,
    password: string,
}

export interface GetUserCountResponse {
    success: true,
    message: string,
    data: number,
}


