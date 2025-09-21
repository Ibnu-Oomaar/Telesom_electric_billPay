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
    profile:      string;
    bio:          null | string;
    created_At:   Date;
    role:         string;
}

export interface IManageSearchUserResponse {
    isSuccess: boolean;
    Message:   string;
    data:      Datum[];
}


export interface IManageDeleteUserResponse {
    isSuccess: boolean;
    Message: string;
}
