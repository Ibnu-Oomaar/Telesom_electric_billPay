import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { Owner_response } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios, { AxiosError } from "axios";


const initialState = {
    loading: false,
    data: {} as Owner_response,
    error: ""
}

export const owner_Fn = createAsyncThunk("get Owner_response", async(_, {rejectWithValue}) => {
    try {
        
        const res = await axios.get(`${BASE_API_URL}/users/owner`);

        return res.data;
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
});


export const owner_Slice = createSlice({
    name: "get Owner_response",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(owner_Fn.pending, (state) => {
            state.loading = true;
            state.data = {} as Owner_response;
            state.error = "";
        });
        builder.addCase(owner_Fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as Owner_response;
            state.error = "";
        });
        builder.addCase(owner_Fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as Owner_response;
            state.error = action.payload as string;
        });
    }
});