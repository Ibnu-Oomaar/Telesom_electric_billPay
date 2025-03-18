import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_all_users_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios, { AxiosError } from "axios";


const initialState = {
    loading: false,
    data: {} as IList_all_users_response,
    error: ""
}

export const get_all_users_Fn = createAsyncThunk("list users", async(data: {email: string, token: string},{rejectWithValue}) => {
    try {

        const res = await axios.get(`${BASE_API_URL}/users/list/${data.email}`, {
            headers: {
                Authorization: `Brear ${data.token}`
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

export const get_all_users_Slice = createSlice({
    name: "list users",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(get_all_users_Fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_all_users_response;
            state.error = "";
        });
        builder.addCase(get_all_users_Fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload! as IList_all_users_response;
            state.error = "";
        });
        builder.addCase(get_all_users_Fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_all_users_response;
            state.error = action.payload as string;
        });
    }
});