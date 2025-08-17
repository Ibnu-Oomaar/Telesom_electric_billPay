import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IForget_password_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const initialState = {
    loading: false,
    data: {} as IForget_password_response,
    error: ""
}

export const forgot_password_fn = createAsyncThunk("forgot password", async (email: string, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/code/send-code`, {email});

        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE);
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});

export const forgot_password_slice = createSlice({
    name: "forgot password",
    initialState,
    reducers: {
        resetForgotPassword(builder) {
            builder.loading = false;
            builder.data = {} as IForget_password_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(forgot_password_fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IForget_password_response;
            state.error = "";
        });
        builder.addCase(forgot_password_fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IForget_password_response;
            state.error = "";

            localStorage.setItem("verify", action.payload.user.email)
        });
        builder.addCase(forgot_password_fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IForget_password_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetForgotPassword } = forgot_password_slice.actions;