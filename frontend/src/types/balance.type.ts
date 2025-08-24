export interface IList_my_balance_response {
    isSuccess: boolean;
    Message:   string;
    myBalance: string;
}

export interface ITransfer_money_response {
    isSuccess: boolean;
    Message:   string;
    user:      User;
}

export interface User {
    first_name: string;
    last_name:  string;
    phone_number: string;
    profile:    string;
    role:       string;
}

export interface ITransfer_money_body {
    phone_number: string;
    amount: string;
    secret_key: string;
    token: string;
}

export interface Sim_body {
    phone_number: string;
    amount: number;
    secret_key: string;
    billId: string;
    method: string;
    reference?: string;
    token: string;
}