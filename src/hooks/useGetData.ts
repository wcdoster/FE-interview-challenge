import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchAccountData, fetchUsageData } from "../api/mockApi";
import {
  fetchCompleted,
  fetchError,
  fetchPending,
  setData,
} from "../redux/actions";

export const useGetInitialData = (): void => {
  const dispatch = useDispatch();

  const fetchData = async () => {
    dispatch(fetchPending());
    try {
      const account = await fetchAccountData();
      const usage = await fetchUsageData();
      if (!account || !usage) {
        throw new Error(
          "There was an issue retrieving your information. Please try again later."
        );
      }
      dispatch(setData({ usage, account }));
    } catch (e: any) {
      dispatch(fetchError(e.message));
    } finally {
      dispatch(fetchCompleted());
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
};
