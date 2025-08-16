import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { Sim_body } from "@/types/balance.type";
import { IPay_bill_response } from "@/types/my_billls.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IPay_bill_response,
    error: ""
}

export const pay_bill_by_edahabFn = createAsyncThunk("pay by edahab", async(data: Sim_body, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/bill/pay-bill`, data, {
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

export const pay_bill_by_edahab_slice = createSlice({
    name: "pay by edahab",
    initialState,
    reducers: {
        resetPayBillByEdahab(builder) {
            builder.loading = false;
            builder.data = {} as IPay_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(pay_bill_by_edahabFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IPay_bill_response;
            state.error = "";
        });
        builder.addCase(pay_bill_by_edahabFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IPay_bill_response;
            state.error = "";
        });
        builder.addCase(pay_bill_by_edahabFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IPay_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetPayBillByEdahab } = pay_bill_by_edahab_slice.actions;