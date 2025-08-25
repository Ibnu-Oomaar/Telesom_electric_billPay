import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { latestRegistersResponse } from "@/types/admin/statistics.type";


const initialState = {
    loading: false,
    data: {} as latestRegistersResponse,
    error: ""
}

export const latestRegistersFn = createAsyncThunk("latestRegisters", async(token: string, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/latestRegisters`, {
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

export const latestRegistersSlice = createSlice({
    name: "latestRegisters",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(latestRegistersFn.pending, (state) => {
            state.loading = true;
            state.data = {} as latestRegistersResponse;
            state.error = "";
        });
        builder.addCase(latestRegistersFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as latestRegistersResponse;
            state.error = "";
        });
        builder.addCase(latestRegistersFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as latestRegistersResponse;
            state.error = action.payload as string;
        });
    }
});