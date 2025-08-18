import axios from "axios"
import { LoginPayload } from "../../redux/types/loginTypes";

export const loginApi = async (payload: LoginPayload) => {
    const response = await axios.post("/api/login", payload);
    console.log("Authapi login",response);
    
    return response?.data;
} 