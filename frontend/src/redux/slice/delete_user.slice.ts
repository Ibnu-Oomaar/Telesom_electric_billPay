import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IDelete_user_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const initialState = {
    loading: false,
    data: {} as IDelete_user_response,
    error: ""
}

export const delete_userFn = createAsyncThunk("delete user", async(token: string, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.delete(`${BASE_API_URL}/users/delete`, {
            headers: {
                Authorization: `Bearer ${token}`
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

export const delete_user_slice = createSlice({
    name: "delete user",
    initialState,
    reducers:{
        deleteUser(state) {
            state.loading = false;
            state.data = {} as IDelete_user_response; 
            state.error = ""; 

            localStorage.removeItem("loginData");
            localStorage.removeItem("registerData");
            localStorage.removeItem("profileImg");
            localStorage.removeItem("update_user_details");
        }
    },
    extraReducers(builder) {
        builder.addCase(delete_userFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IDelete_user_response;
            state.error = "";
        });
        builder.addCase(delete_userFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IDelete_user_response;
            state.error = "";
        });
        builder.addCase(delete_userFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IDelete_user_response;
            state.error = action.payload as string;
        });
    }
});

export const {deleteUser} = delete_user_slice.actions