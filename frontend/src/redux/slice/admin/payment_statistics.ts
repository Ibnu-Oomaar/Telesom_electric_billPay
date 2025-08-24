import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { paymentStatisticsResponse } from "@/types/admin/statistics.type";


const initialState = {
    loading: false,
    data: {} as paymentStatisticsResponse,
    error: ""
}

export const paymentStatisticsFn = createAsyncThunk("paymentStatistics", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/paymentStatistics`, {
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

export const paymentStatisticsSlice = createSlice({
    name: "paymentStatistics",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(paymentStatisticsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as paymentStatisticsResponse;
            state.error = "";
        });
        builder.addCase(paymentStatisticsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as paymentStatisticsResponse;
            state.error = "";
        });
        builder.addCase(paymentStatisticsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as paymentStatisticsResponse;
            state.error = action.payload as string;
        });
    }
});