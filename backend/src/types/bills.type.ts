import { BillAction } from "../../generated/prisma/enums";

export interface ICreate_bill_payload {
    amount: number;
    dueDate: Date;
}

export interface ICreate_bill_for_owner_payload {
    houseId: string;
    amount: number;
    dueDate: Date;
}

export interface ICreate_bill_payload_push {
    houseId: string;
    amount: number;
    dueDate: Date;
    period: Date;
    status: BillAction;
}

export interface ICreate_bill_cash_payload {
    amount: number;
    billId: string;
}

export interface IUpdate_bill_payload {
  billId: string;   
  amount: number;  
  status: BillAction;
  dueDate: Date;        
  isDebt: boolean;     
  houseId: string;      
  period: Date;     
  paidDate?: Date;
}
