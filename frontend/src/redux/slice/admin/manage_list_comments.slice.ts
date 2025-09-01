import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { IList_comments_response } from "@/types/comments.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as IList_comments_response,
    error: ""
}

export const list_comment_Fn = createAsyncThunk("list comments", async({token, page}: {token: string, page: number}, {rejectWithValue}) => {
    try {
        
        const res = await axiosInstance.get(`${BASE_API_URL}/manage/listComments?page=${page}&size=10`, {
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


export const list_comment_Slice = createSlice({
    name: "list comment",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder.addCase(list_comment_Fn.pending, (state) => {
            state.loading = true;
            state.data = {} as IList_comments_response;
            state.error = "";
        });
        builder.addCase(list_comment_Fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as IList_comments_response;
            state.error = "";
        });
        builder.addCase(list_comment_Fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as IList_comments_response;
            state.error = action.payload as string;
        });
    }
});