import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageList_bill_body, IManageList_bill_response } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as IManageList_bill_response,
    error: ""
}

export const manageListAllBillsFn = createAsyncThunk("list all bills", async (data: IManageList_bill_body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/listAllBills?page=${data.page}&size=10`, data, {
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

export const manageListAllBillsSlice = createSlice({
    name: "list all bills",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(manageListAllBillsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageListAllBillsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageListAllBillsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageList_bill_response;
            state.error = action.payload as string;
        });
    }
});