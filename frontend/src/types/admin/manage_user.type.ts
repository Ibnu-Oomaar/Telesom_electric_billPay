export interface IManageListAllUsersResponce {
    isSuccess: boolean;
    Message:   string;
    data:      Datum[];
    page:      string;
    size:      string;
}

export interface Datum {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    password:     string;
    profile:      string;
    bio:          null | string;
    created_At:   Date;
    role:         string;
}

export interface IManageListAllUsersBody {
    page: number;
    token: string;
}

export interface IManageDeleteUserResponse {
    isSuccess: string;
    Message: string;
}

export interface IManageDeleteUserBody {
    id: string;
    token: string;
}