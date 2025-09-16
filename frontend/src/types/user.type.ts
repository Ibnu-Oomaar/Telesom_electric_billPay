export interface IRegister_user_response {
    isSuccess: boolean;
    Message:   string;
    user:      User;
    token:     string;
}

export interface IRegister_user_body {
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    password: string;
    confirm_password: string;
    profile:      string;
}

export interface IUpdate_user_details_responce {
    isSuccess: boolean;
    Message: string;
    user: User_details
}

export interface IUpdate_user_details_body {
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    bio?: string;
    token: string;
}

export interface User_details {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
}

export interface ILogin_user_response {
    isSuccess: boolean;
    Message:   string;
    user:      User;
    token:     string;
}

export interface User {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    profile:      string;
    bio: string;
    created_At:   Date;
    role: string;
    stripeCustomerId: string;
}

export interface ILogin_user_body {
    email: string;
    password: string;
}

export interface ILogin_with_google_response {
  isSuccess: boolean;
  Message: string;
  user: Oauth;
  token: string;
}

export interface Oauth {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  profile: string | null;
  phone_number?: string | null;
  state?: string | null;
}

export interface IChange_password_response {
      isSuccess: boolean;
    Message:   string;
}

export interface IChange_password_body {
    CurrentPassword: string;
    NewPassword: string;
    token: string;
}

export interface IDelete_user_response {
    isSuccess: boolean;
    Message:   string;
}

export interface IForget_password_response {
    isSuccess: boolean;
    Message:   string;
    user: CodeUser;
}

export interface CodeUser {
    id:         string;
    first_name: string;
    last_name:  string;
    email:      string;
}

export interface IVerify_code_response {
    isSuccess: boolean;
    Message: string;
    code: string;
}

export interface IReset_password_body {
    code: string;
    new_password: string;
    confirm_password: string;
}

export interface IList_admins_response {
    isSuccess: boolean;
    Message:   string;
    ADMINS:    Admin[];
}

export interface Admin {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    profile:      null | string;
    created_At:   Date;
    role:         string;
    bio: string;
}

export interface IUpdate_role_response {
    isSuccess: boolean;
    Message:   string;
}

export interface IUpdate_role_body {
    email: string;
    role: string;
    token: string;
}

export interface IList_all_users_response {
    isSuccess: boolean;
    Message:   string;
    user:      User;
}

export interface Owner_response {
    isSuccess: boolean;
    Message:   string;
    Owner:     Owner;
}

export interface Owner {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    profile:      string;
    bio: string;
    created_At:   Date;
    role:         string;
}

