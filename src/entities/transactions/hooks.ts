import { useQuery } from "@tanstack/react-query";

import { getTransactions } from "./api/transactions";
import type { TransParams } from "./models";

export const useGetTransactions = ({ limit }: TransParams = {}) =>
  useQuery({
    queryKey: ["transactions", limit],
    queryFn: () => getTransactions({ limit }),
  });
