export interface IUpdateProfileResponce {
    isSuccess: boolean;
    Message:   string;
    profile:   Profile;
}

export interface Profile {
    id:           string;
    first_name:   string;
    last_name:    string;
    state:        string;
    phone_number: string;
    email:        string;
    profile:      string;
    last_login:   Date;
}

export interface IUpdateProfileBody {
    user_id: string;
    profile: string;
    token: string;
}

