export interface IManageList_bill_body {
    status: string;
    token: string;
    page: number;
}

export interface IManageSearchBill {
    id: BigInt;
    token: string;
}

export interface IManageList_bill_response {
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
}