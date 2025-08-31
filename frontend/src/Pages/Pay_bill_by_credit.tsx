import { useStripe, useElements, CardExpiryElement, CardCvcElement, CardNumberElement } from "@stripe/react-stripe-js";
import "@/Styles/Pages/payBillByCredit.scss"
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { useEffect } from "react";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";
import { pay_bill_by_stripe_fn, resetPayBillByStripe } from "@/redux/slice/pay_bill_by_stripe.slice";
import { Input } from "@/components/ui/input";
import { useFormik } from "formik";
import * as yup from "yup"

function PayBillByCredit() {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch<AppDispatch>();

  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const payBillState = useSelector((state: RootState) => state.pay_bill_by_stripeSlice);
  const token = loginState.data?.token || registerState.data?.token || "";

  const isDarkMode = document.documentElement.classList.contains("dark");

  const inputStyle = {
  style: {
    base: {
      fontSize: "16px",
      color: isDarkMode ? "#fff" : "#000",
      "::placeholder": {
        color: isDarkMode ? "#fff" : "#000",
      },
      fontFamily: "Arial, sans-serif",
      padding: "12px",
    },
    invalid: {
      color: "#e53e3e",
    },
  },
};
  const formik = useFormik({
    initialValues: ({
      amount: "",
      billId: "",
      token: token
    }),
    onSubmit(value) {
      const data = {
        ...value
      }
      dispatch(pay_bill_by_stripe_fn(data))
    },
    validationSchema: yup.object({
      amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").length(2).required("Amount is required!"),
      billId: yup.string().required("Bill id is required!")
    })
  });

  useEffect(() => {
  if (payBillState.data?.isSuccess) {
    toast.success(payBillState.data.Message);
  }
}, [payBillState.data?.isSuccess]);

useEffect(() => {
  if (payBillState.error) {
    toast.error(payBillState.error);
  }
}, [payBillState.error]);

useEffect(() => {
  const payWithStripe = async () => {
    if (payBillState.data?.clientSecret) {
      const cardNumberElement = elements?.getElement(CardNumberElement);
      if (!cardNumberElement || !stripe) return;

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        payBillState.data?.clientSecret,
        { payment_method: { card: cardNumberElement } }
      );

      if (error) {
        toast.error(error.message);
      } else if (paymentIntent?.status === "succeeded") {
        toast.success("Payment successful!");
        dispatch(resetPayBillByStripe());
      }
    }
  };

  payWithStripe();
}, [payBillState.data?.clientSecret, stripe, elements, dispatch]);


  return (
    <div className="pay-bill-dashboard bg-white dark:bg-gray-900">
      <div className="pay_form">
        <div className="image">
          <img src="/visa.png" alt="Visa" />
        </div>

        <div className="pay">
          <form onSubmit={formik.handleSubmit}>
            <h2>Payment Details</h2>

            <div className="space-y-4">
      <div className="border p-2 rounded">
        <label className="block text-sm font-medium mb-1">Card Number</label>
        <CardNumberElement options={inputStyle} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-2 rounded">
          <label className="block text-sm font-medium mb-1">Expiry Date</label>
          <CardExpiryElement options={inputStyle} />
        </div>

        <div className="border p-2 rounded">
          <label className="block text-sm font-medium mb-1">CVC</label>
          <CardCvcElement options={inputStyle} />
        </div>
      </div>
    </div>

    <div className="input-box flex gap-2">
      <div>
        <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="amount" value={formik.values.amount} type="text" placeholder="Enter amount" />
      <p className="text-red-500 font-bold">{formik.touched.amount && formik.errors.amount}</p>
      </div>
      <div>
        <Input onChange={formik.handleChange} onBlur={formik.handleBlur} name="billId" value={formik.values.billId} type="text" placeholder="Enter the bill id" />
      <p className="text-red-500 font-bold">{formik.touched.billId && formik.errors.billId}</p>
      </div>
    </div>

    <button
      type="submit" disabled={payBillState.loading} className="text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded justify-center items-center flex">
      {payBillState.loading ? <Spinner /> : "Pay"}
    </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PayBillByCredit;
