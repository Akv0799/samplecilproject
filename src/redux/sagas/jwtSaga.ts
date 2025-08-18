import { call, takeEvery } from "redux-saga/effects";
import { removeToken, setToken } from "../../lib/cookie";
import { JwtActionTypes } from "../types/jwtTypes";

function* handleSetJwt(action: {type: string; payload: string}) {
    yield call (setToken, action.payload);
} 

function* handleRemoveJwt() {
    yield call(removeToken)
}

export default function* jwtSaga() {
    yield takeEvery(JwtActionTypes.SET_JWT, handleSetJwt);
    yield takeEvery(JwtActionTypes.REMOVE_JWT, handleRemoveJwt);
}