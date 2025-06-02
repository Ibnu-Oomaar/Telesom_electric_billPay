import { Button } from "@/components/ui/button";
import "../Styles/Pages/payBillByCredit.scss";
import { Input } from "@/components/ui/input";
import * as yup from "yup"
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { pay_bill_fn } from "@/redux/slice/pay_bill.slice";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect } from "react";
import { toast } from "sonner";
import Spinner from "@/components/Spinner";

function Pay_bill_by_credit() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const payBillState = useSelector((state: RootState) => state.pay_bill_slice);

  const payment_amount = "50"
  const formatCardNumber = (value: string) => {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  };
  

  const formik = useFormik({
    initialValues: {
      cardholder_name: "",
      cardholder_last_name: "",
      card_number: "",
      expiration_month: "",
      expiration_year: "",
      security_code: "",
      amount: payment_amount,
      token: loginState.data.token || registerState.data.token
    },
    onSubmit(value) {
      const data = {
        cardholder_name: value.cardholder_name,
        cardholder_last_name: value.cardholder_last_name,
        card_number: value.card_number,
        expiration_month: value.expiration_month,
        expiration_year: value.expiration_year,
        security_code: value.security_code,
        amount: value.amount,
        token: value.token
      }
      dispatch(pay_bill_fn(data))
    },
    validationSchema: yup.object({
      cardholder_name: yup.string().min(3, "Cardholder Name must have at least 3 characters").max(14, "Cardholder Name must have at most 14 characters").required("Cardholder Name is required!"),
      cardholder_last_name: yup.string().min(3, "Cardholder Last Name must have at least 3 characters").max(14, "Cardholder Last Name must have at most 14 characters").required("Cardholder Last Name is required!"),
      card_number: yup.string().test(  "len", "Card Number must be 16 digits",  (val) => val?.replace(/\s/g, "").length === 16).required("Card Number is required!"),
      expiration_month: yup.string().min(2).max(2).required("Expiration Month is required! and must be 2 characters"),
      expiration_year: yup.string().min(4).max(4).required("Expiration Month is required! and must be 4 characters"),
      security_code: yup.string().min(3).max(3).required("Security Code is required! and must be 3 characters")
    })
  });

  useEffect(() => {
    if(payBillState.error) {
      toast.error(payBillState.error);
    }
    if(payBillState.data.isSuccess) {
      toast.success(payBillState.data.Message);
      formik.resetForm();
    }
  }, [payBillState]);
  
  return (
    <div className="pay-bill-dashboard bg-white dark:bg-gray-900">
      <div className="pay_form">
        <div className="image">
          <div className="img">
          <img src="/visa.png" />
          </div>
        </div>

        <div className="pay">
          <form onSubmit={formik.handleSubmit}>
            <div className="title">
            <h2>Payment Details</h2>
            </div>
            <div className="top_from_flex flex gap-4 w-full justify-between">
            <div className="input-box">
              Cardholder Name
              <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="cardholder_name" value={formik.values.cardholder_name} type="text" placeholder="Cardholder Name" />
              <p className="text-red-500 font-bold">{formik.touched.cardholder_name && formik.errors.cardholder_name}</p>
            </div>
            <div className="input-box">
              Cardholder Last Name
              <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="cardholder_last_name" value={formik.values.cardholder_last_name} type="text" placeholder="Cardholder Last Name" />
              <p className="text-red-500 font-bold">{formik.touched.cardholder_last_name && formik.errors.cardholder_last_name}</p>
            </div>
            </div>
            <div className="input-box">
              Card Number
              <Input onBlur={formik.handleBlur} onChange={(e) => {const formatted = formatCardNumber(e.target.value); formik.setFieldValue("card_number", formatted); }} name="card_number" value={formik.values.card_number} type="text" placeholder="4256 7890 5678 4532" />
              <p className="text-red-500 font-bold">{formik.touched.card_number && formik.errors.card_number}</p>
            </div>
            <div className="pay-footer">
            <div className="under_name">
              <small>Expiry Mounth</small>
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="expiration_month" type="text" value={formik.values.expiration_month} placeholder="09" />
            <p className="text-red-500 font-bold">{formik.touched.expiration_month && formik.errors.expiration_month}</p>
            </div>
            <div className="under_name">
              <small>Expiry Year</small>
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="expiration_year" type="text" value={formik.values.expiration_year} placeholder="2030" />
            <p className="text-red-500 font-bold">{formik.touched.expiration_year && formik.errors.expiration_year}</p>
            </div>
            <div className="under_name">
              <small>CVC</small>
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="security_code" type="text" value={formik.values.security_code} placeholder="145" />
            <p className="text-red-500 font-bold">{formik.touched.security_code && formik.errors.security_code}</p>
            </div>
            </div>
            <div className="amount">
              <h2>Payment amount:</h2>
              <span>${payment_amount}</span>
            </div>
            <Button disabled={payBillState.loading} type="submit" className="text-white bg-rose-600 hover:bg-rose-700">{payBillState.loading ? <Spinner />: "Pay"}</Button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Pay_bill_by_credit;
