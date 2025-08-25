export interface IMangeStatisticsResponse {
    isSuccess:    boolean;
    Message:      string;
    totalUsers:   number;
    totalOwners:  number;
    totalhouses:  number;
    totalBill:    Total;
    totalPayment: Total;
}

export interface Total {
    _sum: Sum;
}

export interface Sum {
    amount: number | null;
}

export interface paymentStatisticsResponse {
    isSuccess: boolean;
    data:      Datum[];
}

export interface Datum {
    month: string;
    total: number;
}

export interface billStatisticsResponse {
    isSuccess: boolean;
    data:      BillData[];
    month:     string;
}

export interface BillData {
    status: string;
    count: number;
}

export interface latestRegistersResponse {
    isSuccess: boolean;
    Message:   string;
    users:     User[];
}

export interface User {
    id: string;
    first_name: string;
    last_name:  string;
    haveHouse:  boolean;
    profile:    string;
    created_At: Date;
}

export interface latestBillsResponse {
    isSuccess: boolean;
    Message:   string;
    bills:     Bill[];
}

export interface Bill {
    id: string;
    status:   string;
    amount:   number;
    payments: Payment[];
}

export interface Payment {
    amount: number;
}
