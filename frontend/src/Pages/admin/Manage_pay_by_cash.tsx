import { useFormik } from "formik";
import * as yup from "yup";
import "@/Styles/Pages/admin/manage_user&house&bills.scss";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";
import { managePayBillByCashFn, resetManagePayBillByCash } from "@/redux/slice/admin/manage_pay_bill_by_cash.slice";


function Manage_pay_by_cash() {

  const { id } = useParams<{id: string}>();
  const dispatch = useDispatch<AppDispatch>();
  const cash = useSelector((state: RootState) => state.managePayBillByCashSlice);
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const token = loginState.data.token || registerState.data.token;

  const formik = useFormik({
        initialValues: {
          billId: id!,
          amount: "",
          token: token
        },
        onSubmit(value) {
          const data = {
            ...value,
            amount: Number(value.amount)
          }
          dispatch(managePayBillByCashFn(data));
        },
        validationSchema: yup.object({
          billId: yup.string().required("Due date is required!"),
          amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").required("Amount is required!")
        })
      });

          useEffect(() => {
            if(cash.data.isSuccess) {
                toast.success(cash.data.Message);
                dispatch(resetManagePayBillByCash());
                formik.resetForm();
              }
      
              if(cash.error) {
                toast.error(cash.error);
              }
          }, [cash])

  return (
    <div className="manage bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md">
      <div className="Img mb-4">
      <img src="/cash.jpg" alt="house" className="rounded-xl shadow" />
      <form onSubmit={formik.handleSubmit} className="absoluteFormBill shadow-lg bg-white dark:bg-gray-900">
        <h2>Pay bill pay cash</h2>
        <small>You are about to create a bill for this owner&apos;s house. Confirm the billing
                <br />period and amount before proceeding.</small>
        <div>
          <Label>Amount</Label>
          <Input name="amount" value={formik.values.amount} onChange={formik.handleChange} placeholder="Enter amount"/>
          <p className="text-red-500 font-bold">{formik.touched.amount && formik.errors.amount}</p>
        </div>

        <div>
          <Label>Bill Id</Label>
          <Input disabled defaultValue={id}/>
        </div>

        <Button type="submit" className="w-full">
          Pay cash
        </Button>
      </form>: 
      </div>
    </div>
  );
}

export default Manage_pay_by_cash;
