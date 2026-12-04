export type Users = {
  user_id: number;
  email: string;
  full_name: string;
  created_at: string;
  avatar_url: string | null;
};

export type UserResponse = {
  user_id: number;
  email: string;
  full_name: string;
  created_at: string;
  avatar_url: string;
  balance: number;
};

export type CreateUser = {
  name: string;
  email: string;
  password: string;
};

export type CreateUserResponse = {
  access_token: string;
  token_type: string;
  user: {
    user_id: number;
    email: string;
    full_name: string;
    created_at: string;
    balance: number;
  };
};
