import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { ILogin_with_google_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const DAFAULT_USER_DATA = localStorage.getItem("loginData") ? JSON.parse(localStorage.getItem("loginData")!) : {};

const initialState = {
    loading: false,
    data: (DAFAULT_USER_DATA as ILogin_with_google_response) || ({} as ILogin_with_google_response),
    error: ""
}

export const googleFn = createAsyncThunk("google oauth login", async (credential: string, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/auth/google/callback`, {
            credential,
      });

        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});


export const googleSlice = createSlice({
    name: "google oauth login",
    initialState,
    reducers:{
        googleLogOut(builder) {
            builder.loading = false;
            builder.data = {} as ILogin_with_google_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(googleFn.pending, (state) => {
            state.loading = false;
            state.data = {} as ILogin_with_google_response;
            state.error = "";
        });
        builder.addCase(googleFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ILogin_with_google_response;
            state.error = "";
            localStorage.setItem("loginData", JSON.stringify(action.payload));
        });
        builder.addCase(googleFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ILogin_with_google_response;
            state.error = action.payload as string;
        });
    }
});

export const { googleLogOut } = googleSlice.actions;