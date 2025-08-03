import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IReceived_Awakening_Response } from "@/types/awakening.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IReceived_Awakening_Response,
    error: ""
}

export const get_all_awakeningFn = createAsyncThunk("list Awakening", async(token: string,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/message/list`, {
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

export const get_all_awakening_slice = createSlice({
    name: "list Awakening",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(get_all_awakeningFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IReceived_Awakening_Response;
            state.error = "";
        });
        builder.addCase(get_all_awakeningFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IReceived_Awakening_Response;
            state.error = "";
        });
        builder.addCase(get_all_awakeningFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IReceived_Awakening_Response;
            state.error = action.payload as string;
        });
    }
});