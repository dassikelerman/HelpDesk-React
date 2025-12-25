export interface AuthFormInputs {
    name?: string;
    email: string;
    password: string;
}

export type Role = "customer" | "agent" | "admin";

export interface User{
id?:	number
name:	string
email:	string
role:	Role
created_at:	string 
}

export interface CreateUser {
  name: string;
  email: string;
  password: string;
  role: Role;
}