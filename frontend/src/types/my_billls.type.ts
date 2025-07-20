export interface IList_bill_response {
    isSuccess: boolean;
    Message:   string;
    bill:      Bill[];
}

export interface Bill {
    id:                   string;
    cardholder_name:      string;
    cardholder_last_name: string;
    card_number:          string;
    expiration_month:     number;
    expiration_year:      number;
    security_code:        number;
    amount:               string;
    is_payed:             boolean;
    method:               string;
    user_id:              string;
    payed_At:             Date;
}

export interface IPay_bill_response {
    isSuccess: boolean;
    Message:   string;
}

export interface IList_bill_by_zaad_response {
    isSuccess: boolean;
    Message:   string;
    bill: [];
}

export interface IPay_bill_body {
    cardholder_name: string,
    cardholder_last_name: string,
    card_number: string,
    expiration_month: string,
    expiration_year: string,
    security_code: string,
    amount: string,
    token: string;
}

