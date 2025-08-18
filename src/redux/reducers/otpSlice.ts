import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OTPState } from "../types/otpTypes";

const initialState: OTPState ={
    mobile: 0,
    otpSent: false,
    message: "Initial State",
    pending: false
}
// saga me ek aisac anction  funtion bana hai jo 
const otpSlice = createSlice({
    name: 'otps',
    initialState,
    reducers: {
        setMobile(state, action: PayloadAction<number>){
            state.mobile = action.payload;
        },
        otpPending(state) {
            state.pending = true;
            state.otpSent = false;
            state.message = 'Sending OTP... ';
        },
        otpSuccess(state, action: PayloadAction<string>) {
            state.pending = false;
            state.otpSent = true;
            state.message = action.payload;
        },
        otpFailure(state, action: PayloadAction<string>) {
            state.pending = false;
            state.otpSent = false;
            state.message = action.payload;
        },
    },
});

export const {setMobile, otpPending, otpSuccess, otpFailure } = otpSlice.actions;
export default otpSlice.reducer;