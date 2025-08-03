import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import {  ITransfer_money_body, ITransfer_money_response } from "@/types/balance.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as ITransfer_money_response,
    error: ""
}

export const transfer_by_edahabFn = createAsyncThunk("transfer_by_edahab", async(data: ITransfer_money_body,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/users/send-money-by-edahab`, data, {
            headers: {
                Authorization: `Bearer ${data.token}`
            }
        });
        
        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const transfer_by_edahab_slice = createSlice({
    name: "transfer_by_edahab",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(transfer_by_edahabFn.pending, (state) => {
            state.loading = true;
            state.data = {} as ITransfer_money_response;
            state.error = "";
        });
        builder.addCase(transfer_by_edahabFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ITransfer_money_response;
            state.error = "";
        });
        builder.addCase(transfer_by_edahabFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ITransfer_money_response;
            state.error = action.payload as string;
        });
    }
});