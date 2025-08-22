import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { ICreate_bill_Body, ICreate_bill_response } from "@/types/admin/manage_bills.type";


const initialState = {
    loading: false,
    data: {} as ICreate_bill_response,
    error: ""
}

export const manageCreateBillsFn = createAsyncThunk("manage add bill", async(data: ICreate_bill_Body, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/createBills`, data, {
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

export const manageCreateBillsSlice = createSlice({
    name: "manage add bill",
    initialState,
    reducers: {
        resetManageCreateBills(builder) {
            builder.loading = false;
            builder.data = {} as ICreate_bill_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageCreateBillsFn.pending, (state) => {
            state.loading = true;
            state.data = {} as ICreate_bill_response;
            state.error = "";
        });
        builder.addCase(manageCreateBillsFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ICreate_bill_response;
            state.error = "";
        });
        builder.addCase(manageCreateBillsFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ICreate_bill_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageCreateBills } = manageCreateBillsSlice.actions;