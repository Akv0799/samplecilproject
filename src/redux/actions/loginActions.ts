import { error } from "console";
import { LoginPayload, LoginActiontypes } from "../types/loginTypes"

export const loginRequest = (payload: LoginPayload) => ({
  type: LoginActiontypes.LOGIN_REQUEST,
  payload,
});

export const loginSuccess = (token: string , role: string ) => ({
    type: LoginActiontypes.LOGIN_SUCCESS,
    payload: {token, role},
});

export const loginFailure = (error: string) => ({
    type: LoginActiontypes.LOGIN_FAILURE,
    payload: error,
});

export const hydrateToken = (token: string, role: string) => ({
    type: LoginActiontypes.HYDRATE_TOKEN,
    payload: {token, role}
});

export const logout = () => ({
  type: LoginActiontypes.LOGOUT,
});
