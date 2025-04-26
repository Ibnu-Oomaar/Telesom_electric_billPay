import { useEffect } from "react"
import "../Styles/Pages/edahab.scss"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useFormik } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/redux/store"
import { transfer_by_edahabFn } from "@/redux/slice/transfer_by_edahab.slice"
import { toast } from "sonner"
import * as yup from "yup"
import Spinner from "@/components/Spinner"

function Edahab() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const edahabState = useSelector((state: RootState) => state.transfer_by_edahab_slice);

  const handleAddNumber = (num: string) => {
    formik.setFieldValue("phone_number", formik.values.phone_number + num)
  }
  const handleDeleteLast = () => {
    formik.setFieldValue("phone_number", formik.values.phone_number.slice(0, -1))
  }

  const handleClearAll = () => {
    formik.setFieldValue("phone_number", "")
  }

  const formik = useFormik({
    initialValues: {
      phone_number: "",
      amount: "",
      secret_key: "",
      token: loginState.data.token || registerState.data.token
    },
    onSubmit(values) {
      const data = {
        phone_number: values.phone_number,
        amount: values.amount,
        secret_key: values.secret_key,
        token: values.token
      }
      dispatch(transfer_by_edahabFn(data))
    },
    validationSchema: yup.object({
      phone_number: yup.string().min(7, "Phone number must have at least 7 characters").max(14, "Phone number must have at most 14 characters").required("Phone number is required!"),
      amount: yup.string().min(1, "You can only send money between $1 --- $99").max(2, "You can only send money between $1 --- $99").required("amount is required!"),
      secret_key: yup.string().min(4, "Secret key must be 4 characters").max(4, "Secret key must be 4 characters").required("Secret key is required!")
    })
  });

  useEffect(() => {
    if(edahabState.data.isSuccess) {
      toast.success(edahabState.data.Message)
      formik.resetForm();
    }
    if(edahabState.error) {
      toast.error(edahabState.error)
    }
  }, [edahabState])

  return (
    <div className="edahab">
      <div className="edahab_form">
        <form onSubmit={formik.handleSubmit}>
          <div className="find_user">
          <div className="input-box bg-white dark:bg-black">
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} placeholder="Enter user phone number" name="phone_number" value={formik.values.phone_number} readOnly />
            <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="amount" value={formik.values.amount} placeholder="Enter money amount" />
            <p className="text-red-500 font-bold">{formik.touched.amount && formik.errors.amount}</p>
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="secret_key" value={formik.values.secret_key} placeholder="Enter secret key" />
            <p className="text-red-500 font-bold">{formik.touched.secret_key && formik.errors.secret_key}</p>
            <Button type="submit">{edahabState.loading ? <Spinner />: "Send"}</Button>
          </div>
          </div>

          <div className="user">
            <div className="profile">
              <img src="" />
            </div>
          </div>

          <div className="number_value bg-white dark:bg-black">
            <div className="center_form">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
            <Button key={num} type="button" onClick={() => handleAddNumber(num)}>{num}</Button>
            ))}
            <Button type="button" onClick={handleDeleteLast}>back</Button>
            <Button type="button" onClick={() => handleAddNumber("0")}>0</Button>
            <Button type="button" onClick={handleClearAll}>clear</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Edahab
