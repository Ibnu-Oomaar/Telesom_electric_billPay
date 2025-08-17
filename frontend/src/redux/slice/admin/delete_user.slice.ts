import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageDeleteUserBody, IManageDeleteUserResponse } from "@/types/admin/manage_user.type";


const initialState = {
    loading: false,
    data: {} as IManageDeleteUserResponse,
    error: ""
}

export const manageDeleteUserFn = createAsyncThunk("manage delete user", async(data: IManageDeleteUserBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.delete(`${BASE_API_URL}/manage/deleteUser/${data.id}`, {
            headers: {
                Authorization: `Bearer  ${data.token}`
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

export const manageDeleteUserSlice = createSlice({
    name: "manage delete user",
    initialState,
    reducers: {
        resetManageDeleteUser(builder) {
            builder.loading = false;
            builder.data = {} as IManageDeleteUserResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageDeleteUserFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageDeleteUserResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteUserFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageDeleteUserResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteUserFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageDeleteUserResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageDeleteUser } = manageDeleteUserSlice.actions;