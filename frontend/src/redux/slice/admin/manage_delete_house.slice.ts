import { DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageDeleteHouseResponse } from "@/types/admin/manage_house.type";


const initialState = {
    loading: false,
    data: {} as IManageDeleteHouseResponse,
    error: ""
}

export const manageDeleteHouseFn = createAsyncThunk("manage delete house", async(id: string, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.delete(`/manage/deleteHouse/${id}`);
        
        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const manageDeleteHouseSlice = createSlice({
    name: "manage delete house",
    initialState,
    reducers: {
        resetManageDeleteHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageDeleteHouseResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageDeleteHouseFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageDeleteHouseResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteHouseFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageDeleteHouseResponse;
            state.error = "";
        });
        builder.addCase(manageDeleteHouseFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageDeleteHouseResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageDeleteHouse } = manageDeleteHouseSlice.actions;