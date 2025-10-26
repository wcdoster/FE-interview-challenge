import { Account } from "../types/account";
import { Usage } from "../types/usage";

export const FETCH_PENDING = "FETCH_PENDING";
export const FETCH_COMPLETED = "FETCH_COMPLETED";
export const FETCH_ERROR = "FETCH_ERROR";
export const FETCH_SUCCESS = "FETCH_SUCCESS";

interface FetchPendingAction {
  type: typeof FETCH_PENDING;
}

interface FetchCompletedAction {
  type: typeof FETCH_COMPLETED;
}

interface FetchErrorAction {
  type: typeof FETCH_ERROR;
  payload: string;
}

interface FetchSuccessAction {
  type: typeof FETCH_SUCCESS;
  payload: { account: Account; usage: Usage };
}

export type ActionTypes =
  | FetchPendingAction
  | FetchCompletedAction
  | FetchErrorAction
  | FetchSuccessAction;

export const fetchPending = (): FetchPendingAction => {
  return {
    type: FETCH_PENDING,
  };
};

export const fetchCompleted = (): FetchCompletedAction => {
  return {
    type: FETCH_COMPLETED,
  };
};

export const fetchError = (payload: string): FetchErrorAction => {
  return {
    type: FETCH_ERROR,
    payload,
  };
};

export const setData = (payload: {
  usage: Usage;
  account: Account;
}): FetchSuccessAction => {
  return {
    type: FETCH_SUCCESS,
    payload,
  };
};
