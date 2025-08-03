import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IUpdateProfileBody, IUpdateProfileResponce } from "@/types/profile.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IUpdateProfileResponce,
    error: ""
}

export const updateProfileFn = createAsyncThunk("update profile", async (data: IUpdateProfileBody, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.put(`${BASE_API_URL}/users/update-profile`, data, {
            headers: {
                Authorization: `Bearer ${data.token}`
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


export const updateProfileSlice = createSlice({
    name: "update profile",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(updateProfileFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IUpdateProfileResponce;
            state.error = "";
        });
        builder.addCase(updateProfileFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IUpdateProfileResponce;
            state.error = "";

            localStorage.setItem("profileImg", action.payload.profile.profile);
        });
        builder.addCase(updateProfileFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IUpdateProfileResponce;
            state.error = action.payload as string;
        });
    }
});
