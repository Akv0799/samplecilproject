import { getToken } from "../../lib/cookie";
import { setJWT } from "../reducers/jwtReducer";
import { AppDispatch } from "../store";
import { JwtActionTypes } from "../types/jwtTypes";

export const setJwt = (token: string) => ({
    type: JwtActionTypes.SET_JWT,
    payload: token,
});

export const removeJwt = () => ({
    type: JwtActionTypes.REMOVE_JWT,
});

export const hydrateJwt = () => {
  return (dispatch: AppDispatch) => {
    const token = getToken();
    if (token) {
      dispatch(setJWT(token));
    }
  };
};
