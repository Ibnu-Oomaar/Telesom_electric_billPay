import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { notificationResponse } from "@/types/setting.type";


const initialState = {
    loading: false,
    data: {} as notificationResponse,
    error: ""
}

export const emailNotificationFn = createAsyncThunk("update emailNotification", async({token, position}: {token: string, position: boolean}, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/setting/emailNotification`, {position}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});


export const emailNotificationSlice = createSlice({
    name: "update emailNotification",
    initialState,
    reducers:{
        resetEmailNotification(builder) {
            builder.loading = false;
            builder.data = {} as notificationResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(emailNotificationFn.pending, (state) => {
            state.loading = true;
            state.data = {} as notificationResponse;
            state.error = "";
        });
        builder.addCase(emailNotificationFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as notificationResponse;
            state.error = "";
        });
        builder.addCase(emailNotificationFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as notificationResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetEmailNotification } = emailNotificationSlice.actions;