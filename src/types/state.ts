import { Account } from "./account";
import { Usage } from "./usage";

export interface StoreState {
  isLoading: boolean;
  error: string | null;
  usage: Usage | null;
  account: Account | null;
}
