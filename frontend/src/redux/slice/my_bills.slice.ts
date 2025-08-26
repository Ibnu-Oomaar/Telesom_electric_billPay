import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_bill_response, IList_myBills_body_response } from "@/types/my_billls.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_bill_response,
    error: ""
}

export const get_all_my_bills_fn = createAsyncThunk("list my bills", async(data: IList_myBills_body_response, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/bill/list/${data.status}?page=${data.page}&size=10`, {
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

export const get_all_my_bill_slice = createSlice({
    name: "list my bills",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(get_all_my_bills_fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_bill_response;
            state.error = "";
        });
        builder.addCase(get_all_my_bills_fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_bill_response;
            state.error = "";
        });
        builder.addCase(get_all_my_bills_fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_bill_response;
            state.error = action.payload as string;
        });
    }
});