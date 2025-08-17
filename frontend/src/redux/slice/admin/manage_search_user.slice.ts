import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageSearchUserBody, IManageSearchUserResponse } from "@/types/admin/manage_user.type";


const initialState = {
    loading: false,
    data: {} as IManageSearchUserResponse,
    error: ""
}

export const manageSearchUserFn = createAsyncThunk("manage searching user", async(data: IManageSearchUserBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/searchUser/${data.phone_number}`, {
            headers: {
                Authorization: ` Bearer  ${data.token}`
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

export const manageSearchUserSlice = createSlice({
    name: "manage searching user",
    initialState,
    reducers: {
        resetManageSearchUser(builder) {
            builder.loading = false;
            builder.data = {} as IManageSearchUserResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageSearchUserFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageSearchUserResponse;
            state.error = "";
        });
        builder.addCase(manageSearchUserFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageSearchUserResponse;
            state.error = "";
        });
        builder.addCase(manageSearchUserFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageSearchUserResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageSearchUser } = manageSearchUserSlice.actions;