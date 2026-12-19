import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";

import {
  createBudget,
  deleteBudget,
  getBudgets,
  updateBudget,
} from "./api/budgets";
import type { Budget, UpdateBudget } from "./models";

export const useGetBudgets = () => {
  return useQuery({
    queryKey: ["budgets"],
    queryFn: () => getBudgets(),
  });
};

export const useBudgetCreate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ body }: Budget) => createBudget({ body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
};

export const useDeleteBudget = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ budgetId }: { budgetId: number }) =>
      deleteBudget({ budgetId }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
};

export const useUpdateBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ budgetId, body }: UpdateBudget) =>
      updateBudget({ budgetId, body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgets"] });
    },
  });
};
