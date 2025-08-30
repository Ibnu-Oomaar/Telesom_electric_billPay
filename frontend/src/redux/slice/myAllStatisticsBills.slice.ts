import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import axiosInstance from "@/constant/referesh_token";
import { myAllStatisticsBillsResponse } from "@/types/my_billls.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";

const initialState = {
    loading: false,
    data: {} as myAllStatisticsBillsResponse,
    error: ""
}


export const myAllStatisticsBillsFn = createAsyncThunk("myAllStatisticsBills", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/bill/myAllStatisticsBills`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE);
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});

export const myAllStatisticsBillsSlice = createSlice({
    name: "myAllStatisticsBills",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(myAllStatisticsBillsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as myAllStatisticsBillsResponse;
            state.error = "";
        })
        builder.addCase(myAllStatisticsBillsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as myAllStatisticsBillsResponse;
            state.error = "";
        })
        builder.addCase(myAllStatisticsBillsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as myAllStatisticsBillsResponse;
            state.error = action.payload as string;
        })
    }
});