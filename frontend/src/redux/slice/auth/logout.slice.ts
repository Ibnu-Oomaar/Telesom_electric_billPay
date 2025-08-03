import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import axiosInstance from "@/constant/referesh_token";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";

export const logoutFn = createAsyncThunk("logout", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`${BASE_API_URL}/users/logout`);
    return response.data;
  } catch (error) {
    if(error instanceof AxiosError) {
        return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE);
    }
    return rejectWithValue(DEFAULT_ERROR_MESSAGE);
  }
});
