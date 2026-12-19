import { api } from "../../../shared/client";
import type {
  BaseQuery,
  CreatePotBody,
  PotResponse,
  UpdatePotQuery,
} from "../models";
import { potsPaths } from "../potsPaths";

export const getPots = async (): Promise<PotResponse[]> => {
  const data = await api.get<PotResponse[]>(potsPaths.get());
  return data;
};

export const createPot = async ({
  body,
}: CreatePotBody): Promise<PotResponse> => {
  const data = await api.post<PotResponse>(potsPaths.create(), {}, body);
  return data;
};

export const editPot = async ({
  pot_id,
  body,
}: UpdatePotQuery): Promise<PotResponse> => {
  const data = await api.put<PotResponse>(potsPaths.update(pot_id), {}, body);
  return data;
};

export const deletePot = async ({ pot_id }: { pot_id: number }) => {
  await api.delete(potsPaths.delete(pot_id));
};

type DepositProps = {
  pot_id: number;
  body: {
    amount: number;
  };
};
export const setPotDeposit = async ({
  pot_id,
  body,
}: DepositProps): Promise<PotResponse> => {
  const data = await api.post<PotResponse>(potsPaths.deposit(pot_id), {}, body);
  return data;
};

export interface WithdrawProps extends BaseQuery {
  body: { amount: number };
}
export const potWithdraw = async ({
  pot_id,
  body,
}: WithdrawProps): Promise<PotResponse> => {
  const data = await api.post<PotResponse>(
    potsPaths.withdraw(pot_id),
    {},
    body,
  );
  return data;
};
