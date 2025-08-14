export interface IList_bill_response {
    isSuccess: boolean;
    Message:   string;
    bill:      Bill[];
    user:      User;
}

export interface User {
    first_name: string;
    last_name: string;
}

export interface Bill {
    id:        string;
    houseId:   string;      
    period:    string;     
    amount:    string;
    status:    string;     
    isDebt:    string; 
    dueDate:   string;    
    paidDate:  string;         
    createdAt: string;
    payment:   Payment;
}

export interface Payment {
    method: string,
    amount: number
}

export interface IPay_bill_response {
    isSuccess: boolean;
    Message:   string;
}

export interface IPay_bill_body {
    billId: string;
    amount: string;
    method: string;
    reference?: string;
    token: string;
}

