import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IUpdate_user_details_body, IUpdate_user_details_responce } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IUpdate_user_details_responce,
    error: ""
}

export const update_user_details_fn = createAsyncThunk("update user details", async(data: IUpdate_user_details_body, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/users/update-details`, data, {
            headers: {
                Authorization: `Bearer ${data.token}`
            }
        });

        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});


export const update_user_details_slice = createSlice({
    name: "update user details",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(update_user_details_fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IUpdate_user_details_responce;
            state.error = "";
        });
        builder.addCase(update_user_details_fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IUpdate_user_details_responce;
            state.error = "";

            localStorage.setItem("update_user_details", JSON.stringify(action.payload))
        });
        builder.addCase(update_user_details_fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IUpdate_user_details_responce;
            state.error = action.payload as string;
        });
    }
});