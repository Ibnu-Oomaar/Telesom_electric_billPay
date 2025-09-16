import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IRegister_user_body, IRegister_user_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const DAFAULT_USER_DATA = localStorage.getItem("registerData") ? JSON.parse(localStorage.getItem("registerData")!) : {};

const initialState = {
    loading: false,
    data: (DAFAULT_USER_DATA as IRegister_user_response) || {} as IRegister_user_response,
    error: ""
}

export const registerFn = createAsyncThunk("registeration", async (data: IRegister_user_body, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/users/register`, data);

        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});


export const registerSlice = createSlice({
    name: "registeration",
    initialState,
    reducers:{
        regout(state) {
            state.loading = false;
            state.data = {} as IRegister_user_response; 
            state.error = ""; 
            
            localStorage.removeItem("loginData");
            localStorage.removeItem("registerData");
            localStorage.removeItem("profileImg");
            localStorage.removeItem("update_user_details");
            localStorage.removeItem("localEmailNotification");
            localStorage.removeItem("localPhone_numberNotification");
        }
    },
    extraReducers(builder) {
        builder.addCase(registerFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IRegister_user_response;
            state.error = "";
        });
        builder.addCase(registerFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IRegister_user_response;
            state.error = "";

            localStorage.setItem("registerData", JSON.stringify(action.payload));
        });
        builder.addCase(registerFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IRegister_user_response;
            state.error = action.payload as string;
        });
    }
});

export const {regout} = registerSlice.actions