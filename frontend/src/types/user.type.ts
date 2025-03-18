export interface IRegister_user_response {
    isSuccess: boolean;
    Message:   string;
    user:      User;
}

export interface IRegister_user_body {
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    profile:      string;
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
    profile:      null;
    last_login:   Date;
}

export interface ILogin_user_body {
    email: string;
    password: string;
}

export interface IList_admins {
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
    last_login:   Date;
    role:         string;
}

