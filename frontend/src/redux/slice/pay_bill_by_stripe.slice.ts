import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/constant/referesh_token";
import { BASE_API_URL } from "@/constant";

const initialState = {
  loading: false,
  clientSecret: "",
  error: "",
};

export const pay_bill_by_stripe_fn = createAsyncThunk("pay_bill_by_stripe", async ({ amount, userId, token }: { amount: number; userId: string; token: string }) => {
    const res = await axiosInstance.post(`${BASE_API_URL}/stripe/create-payment-intent`, { amount, userId }, { headers: { Authorization: `Bearer ${token}` }});
    return res.data.clientSecret;
  }
);

export const pay_bill_by_stripeSlice = createSlice({
  name: "pay_bill_by_stripe",
  initialState,
  reducers: {
    resetPayBillByStripe(state) {
      state.loading = false;
      state.clientSecret = "";
      state.error = "";
    },
  },
  extraReducers(builder) {
    builder.addCase(pay_bill_by_stripe_fn.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(pay_bill_by_stripe_fn.fulfilled, (state, action) => {
      state.loading = false;
      state.clientSecret = action.payload;
      state.error = "";
    });
    builder.addCase(pay_bill_by_stripe_fn.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const { resetPayBillByStripe } = pay_bill_by_stripeSlice.actions;
