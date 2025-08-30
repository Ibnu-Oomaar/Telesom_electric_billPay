export interface IList_bill_response {
    isSuccess: boolean;
    Message:   string;
    bill:      Bill[];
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
    payment:   Payment[];
}

export interface IList_myBills_body_response {
    page: number;
    status: string;
    token: string;
}

export interface Payment {
    method: string;
    amount: number;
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

export interface myAllStatisticsBillsResponse {
     isSuccess: boolean;
     Message: string;
     data: IStatisticItem[];
}
 
export interface IStatisticItem {
  month: string;
  amount: number;
}