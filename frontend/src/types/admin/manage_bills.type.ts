export interface IManageList_bill_body {
    status: string;
    token: string;
    page: number;
}

export interface ICreate_bill_response {
    isSuccess: boolean;
    Message:   string;
}

export interface ICreate_bill_Body {
    amount: number;
    dueDate: string;
    token: string;
}

export interface IManageList_owner_bill_body {
    page: number;
    id: string;
    status: string;
    token: string;
}

export interface IManageSearchBill {
    id: BigInt;
    token: string;
}

export interface IManageList_bill_response {
    isSuccess: boolean;
    Message:   string;
    bill:      Bill[];
    page:      string;
    size:      string;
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