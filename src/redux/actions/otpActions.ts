import { AppDispatch } from '../store';
import { otpPending, otpSuccess, otpFailure } from '../reducers/otpSlice';
import { otpservice } from '../../services/axios.services/otpService';

export const sendOtp = (mobile: number) => {
  return async (dispatch: AppDispatch) => {
    dispatch(otpPending());

    try {
      const response = await otpservice.otpSend(mobile);

      if (response.success) {
        dispatch(otpSuccess(response.message));
      } else {
        dispatch(otpFailure(response.message || 'Failed to send OTP.'));
      }
    } catch (error: any) {
      dispatch(otpFailure(error.message || 'Network Error.'));
    }
  };
};


// try {
//       const response = await axios.post('/api/send-otp', { mobile });

//       if (response.data.success) {
//         dispatch(otpSuccess('OTP sent successfully.'));
//       } else {
//         dispatch(otpFailure('Failed to send OTP.'));
//       }
//     } catch (error: any) {
//       dispatch(otpFailure(error.message || 'Network Error.'));
//     }