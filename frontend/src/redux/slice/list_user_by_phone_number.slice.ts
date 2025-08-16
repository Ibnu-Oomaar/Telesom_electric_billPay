import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_all_users_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_all_users_response,
    error: ""
}

export const list_user_by_phoneNumberFn = createAsyncThunk("list users by phone number", async(data: {phone_number: string, token: string},{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/users/list-by-phoneNumber`, data, {
            headers: {
                Authorization: `Bearer ${data.token}`
            }
        });
        
        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const list_user_by_phoneNumber_Slice = createSlice({
    name: "list users by phone number",
    initialState,
    reducers: {
        resetListUserByPhoneNumber(builder) {
            builder.loading = false;
            builder.data = {} as IList_all_users_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(list_user_by_phoneNumberFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_all_users_response;
            state.error = "";
        });
        builder.addCase(list_user_by_phoneNumberFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_all_users_response;
            state.error = "";
        });
        builder.addCase(list_user_by_phoneNumberFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_all_users_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetListUserByPhoneNumber } = list_user_by_phoneNumber_Slice.actions;