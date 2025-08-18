// 📁 src/redux/auth/reducers/index.ts
import { combineReducers } from "@reduxjs/toolkit";
import login from "./loginReducer";
import jwt from "./jwtReducer";

const combineReducer = combineReducers({
  login,
  jwt,
});

export default combineReducer;


// import { combineReducers } from "@reduxjs/toolkit";
// import loginReducer from "./loginReducer";
// import jwtReducer from "./jwtReducer";

// const authReducer = combineReducers({
//     login: loginReducer,
//     jwt: jwtReducer,
// });

// export default authReducer;