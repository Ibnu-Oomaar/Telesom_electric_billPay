import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageUpdateHouseBody, IManageUpdateHouseResponse } from "@/types/admin/manage_house.type";


const initialState = {
    loading: false,
    data: {} as IManageUpdateHouseResponse,
    error: ""
}

export const manageUpdateHouseFn = createAsyncThunk("manage update house", async(data: IManageUpdateHouseBody, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/updateHouse`, data, {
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

export const manageUpdateHouseSlice = createSlice({
    name: "manage update house",
    initialState,
    reducers: {
        resetManageUpdateHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageUpdateHouseResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageUpdateHouseFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageUpdateHouseResponse;
            state.error = "";
        });
        builder.addCase(manageUpdateHouseFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageUpdateHouseResponse;
            state.error = "";
        });
        builder.addCase(manageUpdateHouseFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageUpdateHouseResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageUpdateHouse } = manageUpdateHouseSlice.actions;