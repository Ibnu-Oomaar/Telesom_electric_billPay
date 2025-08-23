import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageDeleteBillBody, IManageDeleteBillResponse } from "@/types/admin/manage_house.type";


const initialState = {
    loading: false,
    data: {} as IManageDeleteBillResponse,
    error: ""
}

export const manageDeleteBillFn = createAsyncThunk("manage delete house", async(data: IManageDeleteBillBody, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.delete(`${BASE_API_URL}/manage/deleteBill/${data.id}`, {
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

export const manageDeleteBillSlice = createSlice({
    name: "manage delete house",
    initialState,
    reducers: {
        resetManageDeleteBill(builder) {
            builder.loading = false;
            builder.data = {} as IManageDeleteBillResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageDeleteBillFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageDeleteBillResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteBillFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageDeleteBillResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteBillFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageDeleteBillResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageDeleteBill } = manageDeleteBillSlice.actions;