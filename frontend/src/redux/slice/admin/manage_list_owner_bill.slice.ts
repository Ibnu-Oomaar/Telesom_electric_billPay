import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageList_bill_response, IManageList_owner_bill_body } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as IManageList_bill_response,
    error: ""
}

export const manageOwnerBillFn = createAsyncThunk("manage owner bill", async(data: IManageList_owner_bill_body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/ownerBill/?page=${data.page}&size=10`, data, {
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

export const manageOwnerBillSlice = createSlice({
    name: "manage owner bill",
    initialState,
    reducers: {
        resetOwnerBill(builder) {
            builder.loading = false;
            builder.data = {} as IManageList_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageOwnerBillFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageOwnerBillFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageOwnerBillFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageList_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetOwnerBill } = manageOwnerBillSlice.actions;