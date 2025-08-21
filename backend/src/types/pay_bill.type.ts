export interface IPay_bill_payload {
    phone_number: string;
    billId: string;
    amount: number;
    method: string;
    reference: string;
}