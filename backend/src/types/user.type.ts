import { ROLE } from "../../generated/prisma/enums";

export interface IRegister_user_pyload {
    first_name: string;
    last_name: string;
    state: string;
    phone_number: string;
    email: string;
    password: string;
    confirm_password: string;
    profile: string | null;
} 

export interface ILogin_user_pyload {
    email: string;
    password: string;
}

export interface IChange_password_pyload {
    CurrentPassword: string;
    NewPassword: string;
}

export interface Role {
    email: string;
    role: ROLE;
}

export interface IUpdate_user_details_pyload {
    first_name: string;
    last_name: string;
    state: string;
    phone_number: string;
    email: string;
    bio: string;
} 