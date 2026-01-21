export type User = {
  id: string;
  name: string;
  email: string;
};
export type UpdateProfilePayload = {
  name?: string;
  email?: string;
};