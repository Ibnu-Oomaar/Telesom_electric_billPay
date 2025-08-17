import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageListAllUsersBody, IManageListAllUsersResponce } from "@/types/admin/manage_user.type";


const initialState = {
    loading: false,
    data: {} as IManageListAllUsersResponce,
    error: ""
}

export const managelistAllUsersFn = createAsyncThunk("manage list all users", async(data: IManageListAllUsersBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.get(`${BASE_API_URL}/manage/listUsers?page=${data.page}&size=10`, {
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

export const managelistAllUsersSlice = createSlice({
    name: "manage list all users",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(managelistAllUsersFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageListAllUsersResponce;
            state.error = "";
        });
        builder.addCase(managelistAllUsersFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageListAllUsersResponce;
            state.error = "";
        });
        builder.addCase(managelistAllUsersFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageListAllUsersResponce;
            state.error = action.payload as string;
        });
    }
});