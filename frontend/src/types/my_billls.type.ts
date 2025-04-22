export interface IPay_bill_response {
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
    payment_amount:       string;
    is_payed:             boolean;
    user_id:              string;
    payed_At:             Date;
}
