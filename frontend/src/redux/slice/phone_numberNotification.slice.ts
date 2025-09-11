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

export const phone_numberNotificationFn = createAsyncThunk("update phone_numberNotification", async({token, position}: {token: string, position: boolean}, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/setting/phone_numberNotification`, {position}, {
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


export const phone_numberNotificationSlice = createSlice({
    name: "update phone_numberNotification",
    initialState,
    reducers:{
        resetPhone_numberNotification(builder) {
            builder.loading = false;
            builder.data = {} as notificationResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(phone_numberNotificationFn.pending, (state) => {
            state.loading = true;
            state.data = {} as notificationResponse;
            state.error = "";
        });
        builder.addCase(phone_numberNotificationFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as notificationResponse;
            state.error = "";
        });
        builder.addCase(phone_numberNotificationFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as notificationResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetPhone_numberNotification } = phone_numberNotificationSlice.actions;