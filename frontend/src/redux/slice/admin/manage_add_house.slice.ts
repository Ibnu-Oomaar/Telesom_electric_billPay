import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageAddHouseBody, IManageAddHouseResponse } from "@/types/admin/manage_house.type";


const initialState = {
    loading: false,
    data: {} as IManageAddHouseResponse,
    error: ""
}

export const manageAddHouseFn = createAsyncThunk("manage add house", async(data: IManageAddHouseBody, { rejectWithValue }) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/addHouse`, data, {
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

export const manageAddHouseSlice = createSlice({
    name: "manage add house",
    initialState,
    reducers: {
        resetManageAddHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageAddHouseResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageAddHouseFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageAddHouseResponse;
            state.error = "";
        });
        builder.addCase(manageAddHouseFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageAddHouseResponse;
            state.error = "";
        });
        builder.addCase(manageAddHouseFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageAddHouseResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageAddHouse } = manageAddHouseSlice.actions;