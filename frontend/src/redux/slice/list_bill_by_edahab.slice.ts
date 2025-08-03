import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_bill_by_zaad_response } from "@/types/my_billls.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_bill_by_zaad_response,
    error: ""
}

export const get_all_bills_by_edahabFn = createAsyncThunk("list bills by edahab", async(token: string,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/bill/list-by-edahab`, {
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

export const get_all_bills_by_edahab_slice = createSlice({
    name: "list bills by edahab",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(get_all_bills_by_edahabFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_bill_by_zaad_response;
            state.error = "";
        });
        builder.addCase(get_all_bills_by_edahabFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_bill_by_zaad_response;
            state.error = "";
        });
        builder.addCase(get_all_bills_by_edahabFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_bill_by_zaad_response;
            state.error = action.payload as string;
        });
    }
});