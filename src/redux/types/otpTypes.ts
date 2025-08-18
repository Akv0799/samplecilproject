export interface OTPState {
    mobile: number,
    otpSent: boolean,
    message: string,
    pending: boolean
}

export interface OTPResponse {
    success: boolean,
    message: string
}