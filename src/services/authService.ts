import axios from "axios";
import type { AuthFormInputs } from "../types/AuthData";

export const authService = {
  register: (data: AuthFormInputs) =>
    axios.post("http://localhost:4000/auth/register", data),

  login: (data: AuthFormInputs) => {
    return axios.post("http://localhost:4000/auth/login", {
      email: data.email,
      password: data.password,
    });
}
}
