import { api } from "../../../shared/client";
import { billsPaths } from "../billsPaths";
import type { RecBillsResponse } from "../models";

export const getRecurringBills = async (): Promise<RecBillsResponse[]> => {
  const data = api.get<RecBillsResponse[]>(billsPaths.getBills());
  return data;
};
