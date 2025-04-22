export interface IPay_bill_payload {
    cardholder_name: string,
    cardholder_last_name: string,
    card_number: string,
    expiration_month: number,
    expiration_year: number,
    security_code: number,
    payment_amount: string
}