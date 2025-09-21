export interface IManageListHousesResponse {
    isSuccess: boolean;
    Message:   string;
    data:      Datum[];
    page:      string;
    size:      string;
}

export interface Datum {
    id:          string;
    meterNumber: string;
    address:     string;
    houseNumber: string | null;
    floors:      string | null;
    status:      string;
    createdAt:   Date;
}

export interface IManageListHousesBody {
    page: number;
    status: string;
}

export interface IManageOwnerHouseBody {
    page: number;
    id: string;
    status: string;
}

export interface IManageDeleteHouseResponse {
    isSuccess: boolean;
    Message: string;
}

export interface IManageDeleteBillResponse {
    isSuccess: boolean;
    Message: string;
}

export interface IManageUpdateHouseResponse {
    isSuccess: boolean;
    Message: string;
}

export interface IManageAddHouseBody {
  phone_number: string;
  meterNumber: string;   
  address: string;
  houseNumber?: string;  
  floors?: number;       
  status: string;            
}

export interface IManageAddHouseResponse {
  isSuccess: boolean;
  Message: string;    
}

export interface IManageSearchHouseResponse {
    isSuccess: boolean;
    Message:   string;
    data:      Datum[];
}
