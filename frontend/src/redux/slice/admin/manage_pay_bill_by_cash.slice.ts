import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IPay_bill_by_cash_body, IPay_bill_by_cash_response } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as IPay_bill_by_cash_response,
    error: ""
}

export const managePayBillByCashFn = createAsyncThunk("manage pay bill by cash", async(data: IPay_bill_by_cash_body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/manage/payBillByCash`, data, {
            headers: {
                Authorization: `Bearer  ${data.token}`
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

export const managePayBillByCashSlice = createSlice({
    name: "manage pay bill by cash",
    initialState,
    reducers: {
        resetManagePayBillByCash(builder) {
            builder.loading = false;
            builder.data = {} as IPay_bill_by_cash_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(managePayBillByCashFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IPay_bill_by_cash_response;
            state.error = "";
        });
        builder.addCase(managePayBillByCashFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IPay_bill_by_cash_response;
            state.error = "";
        });
        builder.addCase(managePayBillByCashFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IPay_bill_by_cash_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetManagePayBillByCash } = managePayBillByCashSlice.actions;