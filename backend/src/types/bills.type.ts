import { BillAction } from "@prisma/client";

export interface ICreate_bill_payload {
    amount: number;
    dueDate: Date;
}

export interface ICreate_bill_cash_payload {
    amount: number;
    dueDate: Date;
    phone_number: string;
    status: BillAction;
    houseId: string;
    billId: number;
}

export interface IUpdate_bill_payload {
  id: string;   
  amount: number;  
  status: BillAction
  dueDate: Date;        
  isDebt: boolean;     
  houseId: string;      
  period: Date;     
  paidDate?: Date | null;
}
