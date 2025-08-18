import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageOwnerHouseBody, IManageListHousesResponse } from "@/types/admin/manage_house";


const initialState = {
    loading: false,
    data: {} as IManageListHousesResponse,
    error: ""
}

export const manageOwnerHouseFn = createAsyncThunk("manage owner houses", async(data: IManageOwnerHouseBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/ownerHouse/${data.id}?page=${data.page}&size=10`, data, {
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

export const manageOwnerHouseSlice = createSlice({
    name: "manage owner houses",
    initialState,
    reducers: {
        resetOwnerHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageListHousesResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageOwnerHouseFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageListHousesResponse;
            state.error = "";
        });
        builder.addCase(manageOwnerHouseFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageListHousesResponse;
            state.error = "";
        });
        builder.addCase(manageOwnerHouseFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageListHousesResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetOwnerHouse } = manageOwnerHouseSlice.actions;