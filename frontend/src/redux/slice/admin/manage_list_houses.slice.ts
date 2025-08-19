import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageListHousesBody, IManageListHousesResponse } from "@/types/admin/manage_house.type";


const initialState = {
    loading: false,
    data: {} as IManageListHousesResponse,
    error: ""
}

export const managelistAllHousesFn = createAsyncThunk("manage list all houses", async(data: IManageListHousesBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/listHouses?page=${data.page}&size=10`, data, {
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

export const managelistAllHousesSlice = createSlice({
    name: "manage list all houses",
    initialState,
    reducers: {
        resetListAllHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageListHousesResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(managelistAllHousesFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageListHousesResponse;
            state.error = "";
        });
        builder.addCase(managelistAllHousesFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageListHousesResponse;
            state.error = "";
        });
        builder.addCase(managelistAllHousesFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageListHousesResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetListAllHouse } = managelistAllHousesSlice.actions;