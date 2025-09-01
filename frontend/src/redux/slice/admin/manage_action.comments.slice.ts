import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IUpdateCommentActionResponse } from "@/types/comments.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IUpdateCommentActionResponse,
    error: ""
}

export const commentActionFn = createAsyncThunk("list comments", async({id, action, token}: {id: string, action: boolean, token: string}, {rejectWithValue}) => {
    try {
        
        const res = await axiosInstance.put(`${BASE_API_URL}/manage/comment`, {id, action},{
            headers: {
                Authorization: `Bearer ${token}`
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


export const commentActionSlice = createSlice({
    name: "list comment",
    initialState,
    reducers:{
        resetCommeAction(builder) {
            builder.loading = false;
            builder.data = {} as IUpdateCommentActionResponse;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(commentActionFn.pending, (state) => {
            state.loading = true;
            state.data = {} as IUpdateCommentActionResponse;
            state.error = "";
        });
        builder.addCase(commentActionFn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IUpdateCommentActionResponse;
            state.error = "";
        });
        builder.addCase(commentActionFn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IUpdateCommentActionResponse;
            state.error = action.payload as string;
        });
    }
});

export const { resetCommeAction } = commentActionSlice.actions;