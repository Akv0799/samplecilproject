import { configureStore } from "@reduxjs/toolkit";
import otpSlice from './reducers/otpSlice';
import authCheckSlice from './reducers/authReducer'
import createSagaMiddleware from "redux-saga";
import authSaga from "./sagas";
import combineReducer from "./reducers";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    otp: otpSlice,
    combineReducers: combineReducer,
    auth: authCheckSlice
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      // serializableCheck: false,
    }).concat(sagaMiddleware),
})

sagaMiddleware.run(authSaga);


// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
