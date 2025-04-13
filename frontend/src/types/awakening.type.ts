export interface IReceivedAwakeningResponse {
    isSuccess: boolean;
    Message:   string;
    content:   Content[];
}

export interface Content {
    id:         string;
    message:    string;
    link:       string;
    user_id:    string;
    created_at: Date;
    user:       User;
}

export interface User {
    first_name: string;
    last_name:  string;
}
