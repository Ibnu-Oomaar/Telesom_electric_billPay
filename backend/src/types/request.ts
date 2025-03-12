import { Request } from "express";

export interface authrequest extends Request {
    user_id?: string;
}