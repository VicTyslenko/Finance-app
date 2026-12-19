export const potsPaths = {
  get: () => `/pots`,
  create: () => `/pots`,
  update: (pot_id: number) => `/pots/${pot_id}`,
  delete: (pot_id: number) => `/pots/${pot_id}`,
  deposit: (pot_id: number) => `/pots/${pot_id}/deposit`,
  withdraw: (pot_id: number) => `/pots/${pot_id}/withdraw`,
};
