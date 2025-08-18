import { all, fork } from "redux-saga/effects";
import jwtSaga from "./jwtSaga";
import authCheckSaga from "./authCheckSaga";

export default function* authSaga() {
    yield all([fork(jwtSaga), fork(authCheckSaga)])
}