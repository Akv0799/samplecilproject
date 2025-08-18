import { createSlice, PayloadAction } from "@reduxjs/toolkit";
export interface AuthCheckState {
  isAuthenticated: boolean;
  loading: boolean;
  token: string | null
}

export interface AuthCheckPayload {
  token: string;
} 

const initialState: AuthCheckState = {
  isAuthenticated: false,
  loading: true,
  token: null
};


const authCheckSlice = createSlice({
  name: 'authCheck',
  initialState,
  reducers: {
    checkAuthRequest: (state) => {
      state.loading = true;
    },

    // checkAuthSuccess: (state, action: PayloadAction<boolean>) => {
    //   state.isAuthenticated = action.payload;
    //   state.loading = false;
    // },
    checkAuthSuccess: (state, action: PayloadAction<AuthCheckPayload>) => {
      // state.isAuthenticated = !!action.payload.token;
      state.isAuthenticated = true;
      state.token = action.payload.token
      state.loading = false;
    },

    checkAuthFailure: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.loading = false;
    },
  },
});
// export const { checkAuthRequest, checkAuthSuccess, checkAuthFailure } = authCheckSlice.actions;
export const authActions  = authCheckSlice.actions;
// export const authReducer = authCheckSlice.reducer;
export default authCheckSlice.reducer;

