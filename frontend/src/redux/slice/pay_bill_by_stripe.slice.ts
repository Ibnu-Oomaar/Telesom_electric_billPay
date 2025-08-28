import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/constant/referesh_token";
import { BASE_API_URL } from "@/constant";
import { StripeResponse } from "@/types/admin/stripe.type";

const initialState = {
  loading: false,
  data: {} as StripeResponse,
  error: "",
};

export const pay_bill_by_stripe_fn = createAsyncThunk("pay_bill_by_stripe", async ({ amount, billId, token }: { amount: number; billId: string; token: string }) => {
    const res = await axiosInstance.post(`${BASE_API_URL}/stripe/create-payment-intent`, { amount, billId }, 
      { 
        headers: { 
          Authorization: `Bearer ${token}` 
    }
  });
    return res.data;
  }
);

export const pay_bill_by_stripeSlice = createSlice({
  name: "pay_bill_by_stripe",
  initialState,
  reducers: {
    resetPayBillByStripe(state) {
      state.loading = false;
      state.data = {} as StripeResponse;
      state.error = "";
    },
  },
  extraReducers(builder) {
    builder.addCase(pay_bill_by_stripe_fn.pending, (state) => {
      state.loading = true;
      state.data = {} as StripeResponse;
      state.error = "";
    });
    builder.addCase(pay_bill_by_stripe_fn.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload as StripeResponse;
      state.error = "";
    });
    builder.addCase(pay_bill_by_stripe_fn.rejected, (state, action) => {
      state.loading = false;
      state.data = {} as StripeResponse;
      state.error = action.payload as string;
    });
  },
});

export const { resetPayBillByStripe } = pay_bill_by_stripeSlice.actions;
