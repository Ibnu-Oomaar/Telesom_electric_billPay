import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import "@/Styles/Pages/payBillByCredit.scss"
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { useEffect } from "react";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";
import { pay_bill_by_stripe_fn, resetPayBillByStripe } from "@/redux/slice/pay_bill_by_stripe.slice";

function PayBillByCredit() {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch<AppDispatch>();

  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const payBillState = useSelector((state: RootState) => state.pay_bill_by_stripeSlice);

  const userId = loginState.data?.user?.id || registerState.data?.user?.id;
  const token = loginState.data?.token || registerState.data?.token;

  const amount = 50;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    dispatch(pay_bill_by_stripe_fn({ amount, userId: userId, token: token }));
  };

  useEffect(() => {
    const payWithStripe = async () => {
      if (payBillState.clientSecret) {
        const cardElement = elements?.getElement(CardElement);
        if (!cardElement || !stripe) return;

        const { error, paymentIntent } = await stripe.confirmCardPayment(payBillState.clientSecret, {
          payment_method: { card: cardElement },
        });

        if (error) {
          toast.error(error.message);
        } else if (paymentIntent?.status === "succeeded") {
          toast.success("Payment successful!");
          dispatch(resetPayBillByStripe());
        }
      }
    };
    payWithStripe();
  }, [payBillState.clientSecret, stripe, elements, dispatch]);

  return (
    <div className="pay-bill-dashboard bg-white dark:bg-gray-900">
      <div className="pay_form">
        <div className="image">
          <img src="/visa.png" alt="Visa" />
        </div>

        <div className="pay">
          <form onSubmit={handleSubmit}>
            <h2>Payment Details</h2>

            <div className="input-box">
              <label>Card Information</label>
              <CardElement options={{ hidePostalCode: true }} />
            </div>

            <div className="amount">
              <h2>Payment amount:</h2>
              <span>${amount}</span>
            </div>

            <button
              type="submit"
              disabled={payBillState.loading}
              className="text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded"
            >
              {payBillState.loading ? <Spinner /> : "Pay"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PayBillByCredit;
