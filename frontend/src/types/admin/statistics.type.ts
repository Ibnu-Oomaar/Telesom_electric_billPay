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
