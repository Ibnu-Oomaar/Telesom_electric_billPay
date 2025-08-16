import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { ICreate_Awakening_Body, ICreate_Awakening_Response } from "@/types/awakening.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as ICreate_Awakening_Response,
    error: ""
}

export const create_awakeningFn = createAsyncThunk("create Awakening", async(data: ICreate_Awakening_Body,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/message/create`, data, {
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

export const create_awakening_slice = createSlice({
    name: "create Awakening",
    initialState,
    reducers: {
        resetAwakening(builder) {
            builder.loading = false;
            builder.data = {} as ICreate_Awakening_Response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(create_awakeningFn.pending, (state) => {
            state.loading = true;
            state.data = {} as ICreate_Awakening_Response;
            state.error = "";
        });
        builder.addCase(create_awakeningFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ICreate_Awakening_Response;
            state.error = "";
        });
        builder.addCase(create_awakeningFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ICreate_Awakening_Response;
            state.error = action.payload as string;
        });
    }
});

export const { resetAwakening } = create_awakening_slice.actions;