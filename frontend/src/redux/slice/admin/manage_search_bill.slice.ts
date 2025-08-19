import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageList_bill_response, IManageSearchBill } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as IManageList_bill_response,
    error: ""
}

export const manageSearchBillsFn = createAsyncThunk("manage searching bill", async(data: IManageSearchBill, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/searchBill/`, data, {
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

export const manageSearchBillsSlice = createSlice({
    name: "manage searching bill",
    initialState,
    reducers: {
        resetManageSearchBill(builder) {
            builder.loading = false;
            builder.data = {} as IManageList_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageSearchBillsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageSearchBillsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageList_bill_response;
            state.error = "";
        });
        builder.addCase(manageSearchBillsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageList_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageSearchBill } = manageSearchBillsSlice.actions;