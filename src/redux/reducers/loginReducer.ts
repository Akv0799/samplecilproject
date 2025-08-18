// 📁 src/redux/auth/reducers/loginReducer.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface LoginState {
    token?: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: LoginState = {
  loading: false,
  error: null,
  isAuthenticated: false,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state) => {
      state.loading = false;
      state.isAuthenticated = true;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
    },
  }
});

export const { loginRequest, loginSuccess, loginFailure, logout } = loginSlice.actions;
export default loginSlice.reducer;


// import { LoginState, LoginActiontypes } from "../types/loginTypes";


// const initialState: LoginState = {
//     token: null,
//     loading: false,
//     error: null,
//     role: undefined,
// }

// const loginReducer = (state = initialState, action: any): LoginState => {
//     switch (action.type) {
//     case LoginActiontypes.LOGIN_REQUEST:
//       return { ...state, loading: true };
//     case LoginActiontypes.LOGIN_SUCCESS:
//       return { ...state, token: action.payload.token, role: action.payload.role, loading: false, error: null };
//     case LoginActiontypes.LOGIN_FAILURE:
//       return { ...state, loading: false, error: action.payload };
//     case LoginActiontypes.HYDRATE_TOKEN:
//       return { ...state, token: action.payload.token, role: action.payload.role };
//     default:
//       return state;
//     }
// }

// export default loginReducer;