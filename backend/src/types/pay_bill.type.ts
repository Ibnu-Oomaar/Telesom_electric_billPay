export interface IPay_bill_payload {
    cardholder_name: string,
    cardholder_last_name: string,
    card_number: string,
    expiration_month: string,
    expiration_year: string,
    security_code: string,
    amount: string
}

export interface IPay_bill_Pay_SIM {
  phone_number: string;
  amount: string;
  secret_key: string;
  user_id: string;
}