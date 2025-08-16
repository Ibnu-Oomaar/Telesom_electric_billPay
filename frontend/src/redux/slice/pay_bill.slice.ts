import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IPay_bill_body, IPay_bill_response } from "@/types/my_billls.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IPay_bill_response,
    error: ""
}

export const pay_bill_fn = createAsyncThunk("pay by credit", async(data: IPay_bill_body, {rejectWithValue}) => {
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

export const pay_bill_slice = createSlice({
    name: "pay by credit",
    initialState,
    reducers: {
        resetPayBill(builder) {
            builder.loading = false;
            builder.data = {} as IPay_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(pay_bill_fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IPay_bill_response;
            state.error = "";
        });
        builder.addCase(pay_bill_fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IPay_bill_response;
            state.error = "";
        });
        builder.addCase(pay_bill_fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IPay_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetPayBill } = pay_bill_slice.actions;