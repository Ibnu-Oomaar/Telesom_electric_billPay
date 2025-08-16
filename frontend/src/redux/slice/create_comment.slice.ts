import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import { ICreate_comments_body, ICreate_comments_response } from "@/types/comments.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import axiosInstance from "@/constant/referesh_token";


const initialState = {
    loading: false,
    data: {} as ICreate_comments_response,
    error: ""
}

export const create_comment_Fn = createAsyncThunk("create comment", async(data: ICreate_comments_body, {rejectWithValue}) => {
    try {
        
        const res = await axiosInstance.post(`${BASE_API_URL}/comment/create`, data, {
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


export const create_comment_Slice = createSlice({
    name: "create comment",
    initialState,
    reducers:{
        resetComment(builder) {
            builder.loading = false;
            builder.data = {} as ICreate_comments_response;
            builder.error = "";
        }
    },
    extraReducers(builder) {
        builder.addCase(create_comment_Fn.pending, (state) => {
            state.loading = true;
            state.data = {} as ICreate_comments_response;
            state.error = "";
        });
        builder.addCase(create_comment_Fn.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload as ICreate_comments_response;
            state.error = "";
        });
        builder.addCase(create_comment_Fn.rejected, (state, action) => {
            state.loading = false;
            state.data = {} as ICreate_comments_response;
            state.error = action.payload as string;
        });
    }
});

export const { resetComment } = create_comment_Slice.actions;