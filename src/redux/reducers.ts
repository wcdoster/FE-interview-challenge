import { StoreState } from "../types/state";
import {
  ActionTypes,
  FETCH_COMPLETED,
  FETCH_ERROR,
  FETCH_PENDING,
  FETCH_SUCCESS,
} from "./actions";

const initialState: StoreState = {
  account: null,
  usage: null,
  isLoading: false,
  error: null,
};

export const rootReducer = (
  state = initialState,
  action: ActionTypes
): StoreState => {
  switch (action.type) {
    case FETCH_PENDING:
      return { ...state, isLoading: true, error: null };
    case FETCH_COMPLETED:
      return { ...state, isLoading: false };
    case FETCH_ERROR:
      return { ...state, error: action.payload };
    case FETCH_SUCCESS:
      return {
        ...state,
        account: action.payload.account,
        usage: action.payload.usage,
      };
    default:
      return state;
  }
};
