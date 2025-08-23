import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IMangeStatisticsResponse } from "@/types/admin/manage_user.type";


const initialState = {
    loading: false,
    data: {} as IMangeStatisticsResponse,
    error: ""
}

export const statisticsFn = createAsyncThunk("statistics", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/statistics`, {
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

export const statisticsSlice = createSlice({
    name: "statistics",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(statisticsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IMangeStatisticsResponse;
            state.error = "";
        });
        builder.addCase(statisticsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IMangeStatisticsResponse;
            state.error = "";
        });
        builder.addCase(statisticsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IMangeStatisticsResponse;
            state.error = action.payload as string;
        });
    }
});