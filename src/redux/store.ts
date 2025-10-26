import { createStore } from "redux";
import { rootReducer } from "./reducers";

// Create the Redux store
export const store = createStore(rootReducer);

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
