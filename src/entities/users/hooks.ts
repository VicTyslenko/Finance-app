import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { createUser, getUser, getUsers } from "./api/users";
import type { CreateUser } from "./models";

export const useGetUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

export const useGetUser = (id: number) =>
  useQuery({
    queryKey: ["user"],
    queryFn: () => getUser(id),
  });

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateUser) => createUser(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });
};
