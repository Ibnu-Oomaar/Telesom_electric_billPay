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
    created_At:   Date;
}

export interface IUpdateProfileBody {
    profile: string | null;
    token: string;
}

