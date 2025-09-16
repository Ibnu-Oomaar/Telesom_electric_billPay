import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { ILogin_user_response, ILogin_user_body } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const DAFAULT_USER_DATA = localStorage.getItem("loginData") ? JSON.parse(localStorage.getItem("loginData")!) : {};

const initialState = {
    loading: false,
    data: (DAFAULT_USER_DATA as ILogin_user_response) || ({} as ILogin_user_response),
    error: ""
}

export const loginFn = createAsyncThunk("login", async (data: ILogin_user_body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/users/login`, data);

        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});


export const loginSlice = createSlice({
    name: "login",
    initialState,
    reducers:{
        logout(state) {
          state.loading = false;
          state.data = {} as ILogin_user_response; 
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
        builder.addCase(loginFn.pending, (state) => {
            state.loading = true;
            state.data = {} as ILogin_user_response;
            state.error = "";
        });
        builder.addCase(loginFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ILogin_user_response;
            state.error = "";
            localStorage.setItem("loginData", JSON.stringify(action.payload));
        });
        builder.addCase(loginFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ILogin_user_response;
            state.error = action.payload as string;
        });
    }
});

export const { logout } = loginSlice.actions;