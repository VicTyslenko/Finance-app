import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { createUser, getUser, getUsers, userLogin } from "./api/users";
import type { CreateUser, CreateUserResponse } from "./models";

const useStartSession = () => {
  const queryClient = useQueryClient();
  return (data: CreateUserResponse) => {
    localStorage.setItem("token", data.access_token);
    queryClient.clear();
    queryClient.setQueryData(["user"], data.user);
  };
};

export const useGetUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

export const useGetUser = () =>
  useQuery({
    queryKey: ["user"],
    queryFn: () => getUser(),
    enabled: !!localStorage.getItem("token"),
    retry: false,
  });

export const useCreateUser = () => {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: (body: CreateUser) => createUser(body),
    onSuccess: startSession,
  });
};

export const useUserLogin = () => {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: (body: { email: string; password: string }) => userLogin(body),
    onSuccess: startSession,
  });
};

export const useUserLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    queryClient.clear();
    navigate("/login");
  };

  
  return { logout };
};
