import axios from "axios";
import { OTPResponse } from "../../redux/types/otpTypes";

export const otpservice = {
    otpSend: async (mobile: number): Promise<OTPResponse> => {
        const response = await axios.post('apicallpath', {mobile});
        return response.data
    }
}