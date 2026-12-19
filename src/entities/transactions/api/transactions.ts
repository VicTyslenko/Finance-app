import { api } from "../../../shared/client";
import type { TransParams, TransactionsResponse } from "../models";
import { transactionsPaths } from "../transactionsPaths";

export const getTransactions = async ({
  limit,
}: TransParams): Promise<TransactionsResponse[]> => {
  if (limit !== undefined && (limit < 1 || limit > 200)) {
    throw new Error(`Limit must be between 1 and 200, got ${limit}`);
  }
  const params = new URLSearchParams();

  if (limit !== undefined) {
    params.set("limit", String(limit));
  }
  const query = params.size ? `?${params}` : "";
  const data = await api.get<TransactionsResponse[]>(
    `${transactionsPaths.transactions}${query}`,
  );

  return data;
};
