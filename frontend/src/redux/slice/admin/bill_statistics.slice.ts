import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { billStatisticsResponse } from "@/types/admin/statistics.type";


const initialState = {
    loading: false,
    data: {} as billStatisticsResponse,
    error: ""
}

export const billStatisticsFn = createAsyncThunk("billStatistics", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/billStatistics`, {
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

export const billStatisticsSlice = createSlice({
    name: "billStatistics",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(billStatisticsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as billStatisticsResponse;
            state.error = "";
        });
        builder.addCase(billStatisticsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as billStatisticsResponse;
            state.error = "";
        });
        builder.addCase(billStatisticsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as billStatisticsResponse;
            state.error = action.payload as string;
        });
    }
});