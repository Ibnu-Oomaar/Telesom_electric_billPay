import { HouseAction } from "@prisma/client";

export interface ICreate_house_payload {
    phone_number: string;
    meterNumber: string;
    status: HouseAction;
    address: string;
    ownerId: string;
}

export interface IUpdate_house_payload {
  id: string;   
  meterNumber: string;   
  address: string;    
  houseNumber?: string;  
  floors?: number;       
  status: HouseAction;        
  ownerId?: string;      
}
