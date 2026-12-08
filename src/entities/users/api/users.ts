import { api } from "../../../shared/client";
import type {
  CreateUser,
  CreateUserResponse,
  UserResponse,
  Users,
} from "../models";

import { usersPaths } from "./paths";

export const getUsers = async (): Promise<Users[]> => {
  const data = await api.get<Users[]>(`${usersPaths.getUsers}`);
  return data;
};

export const getUser = async (): Promise<UserResponse> => {
  const data = await api.get<UserResponse>(usersPaths.getUser);
  return data;
};

export const createUser = async (
  body: CreateUser,
): Promise<CreateUserResponse> => {
  const data = await api.post<CreateUserResponse>(usersPaths.create, {}, body);

  return data;
};

export const userLogin = async (body: {
  email: string;
  password: string;
}): Promise<CreateUserResponse> => {
  const data = await api.post<CreateUserResponse>(usersPaths.login, {}, body);
  return data;
};


