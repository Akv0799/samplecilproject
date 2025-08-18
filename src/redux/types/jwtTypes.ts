export interface JWTState {
  token: string | null;
}

export enum JwtActionTypes {
  SET_JWT = "SET_JWT",
  REMOVE_JWT = "REMOVE_JWT",
}