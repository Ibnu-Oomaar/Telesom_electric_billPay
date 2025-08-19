import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";
import { IManageSearchHouseBody, IManageSearchHouseResponse } from "@/types/admin/manage_house";


const initialState = {
    loading: false,
    data: {} as IManageSearchHouseResponse,
    error: ""
}

export const manageSearchHouseFn = createAsyncThunk("manage searching house", async(data: IManageSearchHouseBody,{rejectWithValue}) => {
    try {

        const res = await axiosInstance.post(`${BASE_API_URL}/manage/searchHouse/${data.materNumber}`, {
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

export const manageSearchHouseSlice = createSlice({
    name: "manage searching house",
    initialState,
    reducers: {
        resetManageSearchHouse(builder) {
            builder.loading = false;
            builder.data = {} as IManageSearchHouseResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(manageSearchHouseFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IManageSearchHouseResponse;
            state.error = "";
        });
        builder.addCase(manageSearchHouseFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IManageSearchHouseResponse;
            state.error = "";
        });
        builder.addCase(manageSearchHouseFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IManageSearchHouseResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetManageSearchHouse } = manageSearchHouseSlice.actions;