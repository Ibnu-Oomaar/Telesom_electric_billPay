import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { ICreate_bill_for_owner_Body, ICreate_bill_response } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as ICreate_bill_response,
    error: ""
}

export const manageCreateBillForOwnerFn = createAsyncThunk("manage add bill for owner", async(data: ICreate_bill_for_owner_Body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/createBillForOwner`, data, {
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

export const manageCreateBillForOwnerSlice = createSlice({
    name: "manage add bill for owner",
    initialState,
    reducers: {
        resetManageCreateBillForOwner(builder) {
            builder.loading = false;
            builder.data = {} as ICreate_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageCreateBillForOwnerFn.pending, (state) => {
            state.loading = true;
            state.data = {} as ICreate_bill_response;
            state.error = "";
        });
        builder.addCase(manageCreateBillForOwnerFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ICreate_bill_response;
            state.error = "";
        });
        builder.addCase(manageCreateBillForOwnerFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ICreate_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageCreateBillForOwner } = manageCreateBillForOwnerSlice.actions;