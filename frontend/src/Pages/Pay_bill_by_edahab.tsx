import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useFormik } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/redux/store"
import * as yup from "yup"
import Spinner from "@/components/Spinner"
import { useEffect } from "react"
import { toast } from "sonner"
import { pay_bill_by_edahabFn, resetPayBillByEdahab } from "@/redux/slice/pay_bill_by_edahab.slice"

function Pay_bill_by_edahab() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const payBillByEdahab = useSelector((state: RootState) => state.pay_bill_by_edahab_slice);

  const handleAddNumber = (num: string) => {
    formik.setFieldValue("phone_number", formik.values.phone_number + num);
  }
  const handleDeleteLast = () => {
    formik.setFieldValue("phone_number", formik.values.phone_number.slice(0, -1));
  }

  const handleClearAll = () => {
    formik.setFieldValue("phone_number", "");
  }

  const formik = useFormik({
    initialValues: {
      phone_number: "",
      amount: "",
      secret_key: "",
      billId: "",
      method: "Edahab",
      token: loginState.data.token || registerState.data.token
    },
    onSubmit(values) {
      const data = {
        ...values
      }
      dispatch(pay_bill_by_edahabFn(data));
    },
    validationSchema: yup.object({
      phone_number: yup.string().matches(/^\d{10}$/, "Phone number must be a valid digit & 10 characters").required("Phone number is required"),
      secret_key: yup.string().matches(/^\d+$/, "Secret key must be a valid digit").min(4, "Secret key must be 4 characters").max(4, "Secret key must be 4 characters").required("Secret key is required!"),
      amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").length(2).required("Amount is required!"),
      billId: yup.string().required("Bill id is required!")
    })
  });

  useEffect(() => {
    if(payBillByEdahab.data.isSuccess) {
      toast.success(payBillByEdahab.data.Message);
      formik.resetForm();
      dispatch(resetPayBillByEdahab());
    }
    if(payBillByEdahab.error) {
      toast.error(payBillByEdahab.error);
    }
  }, [payBillByEdahab])

  return (
    <div className="edahab">
      <div className="edahab_form">
        <form onSubmit={formik.handleSubmit}>
          <div className="find_user">
          <div className="input-box bg-white dark:bg-black">
            Phone number
            <div className="flex gap-8">
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} placeholder="Enter user phone number" name="phone_number" value={formik.values.phone_number} readOnly />
            </div>
            <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
            <div className="input-box">
              Secret key
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="secret_key" value={formik.values.secret_key} placeholder="Enter secret key" />
            <p className="text-red-500 font-bold">{formik.touched.secret_key && formik.errors.secret_key}</p>
            </div>
            <div className="input-box">
              Amount
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="amount" value={formik.values.amount} placeholder="Enter secret key" />
            <p className="text-red-500 font-bold">{formik.touched.amount && formik.errors.amount}</p>
            </div>
            <div className="input-box">
              Bill id
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="billId" value={formik.values.billId} placeholder="Enter secret key" />
            <p className="text-red-500 font-bold">{formik.touched.billId && formik.errors.billId}</p>
            </div>
            <Button type="submit">{payBillByEdahab.loading ? <Spinner />: "Send"}</Button>
          </div>
          </div>

          <div className="number_value bg-white dark:bg-black">
            <div className="center_form">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
            <Button key={num} type="button" className="font-bold" onClick={() => handleAddNumber(num)}>{num}</Button>
            ))}
            <Button type="button" onClick={handleDeleteLast}>back</Button>
            <Button type="button" className="font-bold" onClick={() => handleAddNumber("0")}>0</Button>
            <Button type="button" onClick={handleClearAll}>clear</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Pay_bill_by_edahab
