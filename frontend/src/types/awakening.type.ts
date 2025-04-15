export interface IReceived_Awakening_Response {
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

export interface ICreate_Awakening_Response {
    isSuccess: boolean;
    Message:   string;
    content:   Content;
}

export interface Content {
    id:         string;
    message:    string;
    link:       string;
    user_id:    string;
    created_at: Date;
}

export interface ICreate_Awakening_Body {
    text: string;
    link: string;
    token: string;
}
