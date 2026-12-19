import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

import {
  createPot,
  deletePot,
  editPot,
  getPots,
  potWithdraw,
  setPotDeposit,
  type WithdrawProps,
} from "./api/pots";
import type { CreatePotBody, UpdatePotQuery } from "./models";

export const useGetPots = () =>
  useQuery({
    queryKey: ["pots"],
    queryFn: () => getPots(),
  });

export const useCreatePot = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ body }: CreatePotBody) => createPot({ body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pots"] });
    },
  });
};

export const useUpdatePot = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ pot_id, body }: UpdatePotQuery) => editPot({ pot_id, body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pots"] });
    },
  });
};

export const useDeletePot = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ pot_id }: { pot_id: number }) => deletePot({ pot_id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pots"] });
    },
  });
};

export const usePotDeposit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      pot_id,

      amount,
    }: {
      pot_id: number;
      amount: number;
    }) => setPotDeposit({ pot_id, body: { amount } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pots"] });
    },
  });
};

export const usePotWithdraw = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ pot_id, body }: WithdrawProps) =>
      potWithdraw({ pot_id, body }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["pots"] }),
  });
};
