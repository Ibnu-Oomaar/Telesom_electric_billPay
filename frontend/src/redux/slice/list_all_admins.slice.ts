import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_admins_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_admins_response,
    error: ""
}

export const adminsFn = createAsyncThunk("list ADMINS", async(_,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/users/list-admins`);
        
        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const adminsSlice = createSlice({
    name: "list ADMINS",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(adminsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_admins_response;
            state.error = "";
        });
        builder.addCase(adminsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_admins_response;
            state.error = "";
        });
        builder.addCase(adminsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_admins_response;
            state.error = action.payload as string;
        });
    }
});