import { HouseAction } from "../../generated/prisma/enums";

export interface ICreate_house_payload {
    phone_number: string;
    meterNumber: string;
    houseNumber?: string;
    floors?: number;
    status: HouseAction;
    address: string;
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
