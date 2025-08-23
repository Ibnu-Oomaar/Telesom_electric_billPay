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

export interface IManageSearchUserBody {
    phone_number: string;
    token: string;
}

export interface IManageSearchUserResponse {
    isSuccess: boolean;
    Message:   string;
    data:      Datum[];
}

export interface IManageListAllUsersBody {
    page: number;
    token: string;
}


export interface IManageDeleteUserResponse {
    isSuccess: boolean;
    Message: string;
}

export interface IManageDeleteUserBody {
    id: string;
    token: string;
}

export interface IMangeStatisticsResponse {
    isSuccess: boolean;
    Message:   string;
    totalUsers: string;
    totalOwners: string;
    totalhouses: string;
    totalBill: string;
    totalPayment: string;
}