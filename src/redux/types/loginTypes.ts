export interface LoginPayload {
    email: string;
    password: string;
}

export interface LoginState {
    token: string | null;
    loading: boolean;
    error: string | null;
    role?: string
}

export enum LoginActiontypes {
    LOGIN_REQUEST = "LOGIN_REQUEST",
    LOGIN_SUCCESS = "LOGIN_SUCCESS",
    LOGIN_FAILURE = "LOGIN_FAILURE",
    HYDRATE_TOKEN = "HYDRATE_TOKEN",
    LOGOUT = 'LOGOUT',
}
