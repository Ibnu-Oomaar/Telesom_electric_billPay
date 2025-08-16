import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IDelete_comments_response } from "@/types/comments.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";

const initialState = {
    loading: false,
    data: {} as IDelete_comments_response,
    error: ""
}

export const delete_my_commentFn = createAsyncThunk("delete comment", async({ID, token}: {ID: string, token: string}, {rejectWithValue}) => {
    try {

        const res = await axiosInstance.delete(`${BASE_API_URL}/comment/delete/${ID}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data
        
    } catch (error) {
        if(error instanceof AxiosError) {
            return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE)
        }
        return rejectWithValue(DEFAULT_ERROR_MESSAGE)
    }
});

export const delete_comment_slice = createSlice({
    name: "delete comment",
    initialState,
    reducers:{
        resetDeleteComment(builder) {
            builder.loading = false;
            builder.data = {} as IDelete_comments_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(delete_my_commentFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IDelete_comments_response;
            state.error = "";
        });
        builder.addCase(delete_my_commentFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IDelete_comments_response;
            state.error = "";
        });
        builder.addCase(delete_my_commentFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IDelete_comments_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetDeleteComment } = delete_comment_slice.actions;