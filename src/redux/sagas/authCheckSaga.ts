import { call, put, takeLatest } from "redux-saga/effects";
import { getToken } from "../../lib/cookie";
import { SagaIterator } from "redux-saga";
import { checkAuthFailure, checkAuthRequest, checkAuthSuccess } from "../actions/authCheckActions";
function* handleAuthCheck(): SagaIterator {
  try {
    //const token: string | undefined = yield call(getToken);  // remove SagaIterator
    const token  = yield call(getToken);
    
    console.log("checkAuth Saga", token);
    if (token) {

      yield put(checkAuthSuccess({token}));
    } else {
      
      yield put(checkAuthFailure());
    }
  } catch (err) {
    console.error("Auth hydration failed", err);
    yield put(checkAuthFailure());
  }
}

export default function* authCheckSaga() {
  yield takeLatest(checkAuthRequest().type, handleAuthCheck);
}