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

export interface ICreate_bill_for_owner_Body {
    houseId: string;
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
    id: string;
    token: string;
}

export interface IManageList_bill_response {
    isSuccess: boolean;
    Message:   string;
    bill:      Datum[];
}

export interface Datum {
    id:        string;
    houseId:   string;
    period:    Date;
    amount:    string;
    status:    string;
    isDebt:    boolean;
    dueDate:   Date | Date;
    paidDate:  Date | null;
    createdAt: Date;
}

export interface IPay_bill_by_cash_response {
    isSuccess: boolean;
    Message: string;
}

export interface IPay_bill_by_cash_body {
    amount: number;
    billId: string;
    token: string;
}
