import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_my_balance_response } from "@/types/balance.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_my_balance_response,
    error: ""
}

export const get_my_credit_balanceFn = createAsyncThunk("list my credit balance", async(token: string,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/users/list-my-credit-balance`, {
            headers: {
                Authorization: `Bearer ${token}`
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

export const get_my_credit_balance_slice = createSlice({
    name: "list my credit balance",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(get_my_credit_balanceFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_my_balance_response;
            state.error = "";
        });
        builder.addCase(get_my_credit_balanceFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_my_balance_response;
            state.error = "";
        });
        builder.addCase(get_my_credit_balanceFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_my_balance_response;
            state.error = action.payload as string;
        });
    }
});