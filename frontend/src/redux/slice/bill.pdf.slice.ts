import { BASE_API_URL, DEFAULT_ERROR_MESSAGE } from "@/constant";
import axiosInstance from "@/constant/referesh_token";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";

interface BillPDFState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: BillPDFState = {
  loading: false,
  success: false,
  error: "",
};

export const downloadBillPDF_fn = createAsyncThunk("bills/downloadPDF", async ({ billId, token }: { billId: string; token: string }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`${BASE_API_URL}/bill/pdf/${billId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        responseType: "blob"
      });

      const blob = res.data;

      return { billId, blob };

    } catch (error) {
      if(error instanceof AxiosError) {
        return rejectWithValue(error.response?.data.Message || DEFAULT_ERROR_MESSAGE);
      }
      return rejectWithValue(DEFAULT_ERROR_MESSAGE);
    }
  }
);

export const billPDFSlice = createSlice({
  name: "billPDF",
  initialState,
  reducers: {
    resetPDFState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(downloadBillPDF_fn.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      });
    builder.addCase(downloadBillPDF_fn.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        const { billId, blob } = action.payload;
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `bill_${billId}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      });
    builder.addCase(downloadBillPDF_fn.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetPDFState } = billPDFSlice.actions;
