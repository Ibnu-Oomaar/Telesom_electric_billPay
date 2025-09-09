import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IVerify_code_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const initialState = {
    loading: false,
    data: {} as IVerify_code_response,
    error: ""
}

export const verify_code_fn = createAsyncThunk("verify code", async (code: string, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/code/verify-code`, { code });

        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE);
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});

export const verify_code_slice = createSlice({
    name: "verify code",
    initialState,
    reducers: {
        resetVerifyCode(builder) {
            builder.loading = false;
            builder.data = {} as IVerify_code_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(verify_code_fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IVerify_code_response;
            state.error = "";
        });
        builder.addCase(verify_code_fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IVerify_code_response;
            state.error = "";

            localStorage.setItem("code", action.payload.code);
        });
        builder.addCase(verify_code_fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IVerify_code_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetVerifyCode } = verify_code_slice.actions;