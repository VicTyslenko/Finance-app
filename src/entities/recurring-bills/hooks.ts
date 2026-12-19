import { useQuery } from "@tanstack/react-query";

import { getRecurringBills } from "./api/recurring-bills";

export const useGetRecurringBills = () => {
  return useQuery({
    queryKey: ["recurring-bills"],
    queryFn: () => getRecurringBills(),
  });
};
