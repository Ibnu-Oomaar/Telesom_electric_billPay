import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { latestBillsResponse } from "@/types/admin/statistics.type";


const initialState = {
    loading: false,
    data: {} as latestBillsResponse,
    error: ""
}

export const latestBillsFn = createAsyncThunk("latestBills", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/latestBills`, {
            headers: {
                Authorization: ` Bearer  ${token}`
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

export const latestBillsSlice = createSlice({
    name: "latestBills",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(latestBillsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as latestBillsResponse;
            state.error = "";
        });
        builder.addCase(latestBillsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as latestBillsResponse;
            state.error = "";
        });
        builder.addCase(latestBillsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as latestBillsResponse;
            state.error = action.payload as string;
        });
    }
});