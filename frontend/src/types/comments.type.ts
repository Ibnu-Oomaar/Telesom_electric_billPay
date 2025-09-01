export interface ICreate_comments_response {
    isSuccess: boolean;
    Message:   string;
    comment:   Comment;
}

export interface ICreate_comments_body {
    text: string;
    token: string;
}

export interface IList_comments_response {
    isSuccess: boolean;
    comment:   Comment[];
}

export interface IUpdateCommentActionResponse {
    isSuccess: boolean;
    Message:   string;
}

export interface Comment {
    id:         string;
    text:       string;
    user_id:    string;
    created_At: Date;
    user:       User;
    accepted:   boolean;
}

export interface User {
    first_name: string;
    last_name: string;
    role:       string;
    profile: string | null;
}

export interface IDelete_comments_response {
    isSuccess: boolean;
    Message:   string;
}