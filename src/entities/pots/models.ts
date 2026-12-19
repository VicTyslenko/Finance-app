import type { PotsValidationBody } from "../../pages/pots/components/pots-form/validation";

export type BaseQuery = {
  pot_id: number;
};

export type PotResponse = {
  pot_id: number;
  name: string;
  target: number;
  total: number;
  theme: string;
  created_at: string;
};

export type CreatePotBody = {
  body: PotsValidationBody;
};

export interface UpdatePotQuery extends BaseQuery {
  body: {
    name: string;
    target: number;
    theme: string;
  };
}
