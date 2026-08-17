export type LoginActionState = {
  status: "idle" | "error";

  message?: string;

  fieldErrors?: {
    username?: string[];
    password?: string[];
  };
};

export const initialLoginActionState: LoginActionState = {
  status: "idle",
};
