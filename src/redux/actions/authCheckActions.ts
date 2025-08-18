import { authActions, AuthCheckPayload } from "../reducers/authReducer";

export const checkAuthRequest = () => {
  // type: AuthCheckActionTypes.AUTH_CHECK,
  return authActions.checkAuthRequest()
};

// export const checkAuthSuccess = (payload: AuthCheckPayload) => {
//   // type: AuthCheckActionTypes.AUTH_CHECK_SUCCESS,
//   authActions.checkAuthSuccess(payload)

// };

// export const checkAuthFailure = () => {
//   // type: AuthCheckActionTypes.AUTH_CHECK_FAILURE,
//   authActions.checkAuthFailure();
// };

//export const checkAuthRequest = () => authActions.checkAuthRequest();
export const checkAuthSuccess = (payload: AuthCheckPayload) =>
  authActions.checkAuthSuccess(payload);
export const checkAuthFailure = () => authActions.checkAuthFailure();
