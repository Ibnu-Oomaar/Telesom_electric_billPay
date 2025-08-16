import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IUpdate_role_body, IUpdate_role_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IUpdate_role_response,
    error: ""
}

export const update_role_Fn = createAsyncThunk("update role", async(data: IUpdate_role_body, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/users/update-role`, data, {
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


export const update_role_Slice = createSlice({
    name: "update role",
    initialState,
    reducers:{
        resetUpdateRole(builder) {
            builder.loading = false;
            builder.data = {} as IUpdate_role_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(update_role_Fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IUpdate_role_response;
            state.error = "";
        });
        builder.addCase(update_role_Fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IUpdate_role_response;
            state.error = "";
        });
        builder.addCase(update_role_Fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IUpdate_role_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetUpdateRole } = update_role_Slice.actions;