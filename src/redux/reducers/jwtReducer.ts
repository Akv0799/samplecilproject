// ✅ Corrected version: src/redux/reducers/jwtReducer.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { JWTState } from "../types/jwtTypes";

const initialState: JWTState = { token: null };

const jwtSlice = createSlice({
  name: 'jwt',
  initialState,
  reducers: {
    setJWT: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    clearJWT: (state) => {
      state.token = null;
    },
  },
});

export const { setJWT, clearJWT } = jwtSlice.actions;
export default jwtSlice.reducer;