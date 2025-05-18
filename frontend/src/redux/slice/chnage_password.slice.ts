import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IChange_password_body, IChange_password_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios, { AxiosError } from "axios";

const initialState = {
    loading: false,
    data: {} as IChange_password_response,
    error: ""
}

export const change_passwordFn = createAsyncThunk("change password", async(data: IChange_password_body, {rejectWithValue}) => {
    try {

        const res = await axios.put(`${BASE_API_URL}/users/change-password`, data , {
            headers: {
                Authorization: `Barear ${data.token}`
            }
        });

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const change_password_slice = createSlice({
    name: "change password",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(change_passwordFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IChange_password_response;
            state.error = "";
        });
        builder.addCase(change_passwordFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IChange_password_response;
            state.error = "";
        });
        builder.addCase(change_passwordFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IChange_password_response;
            state.error = action.payload as string;
        });
    }
});