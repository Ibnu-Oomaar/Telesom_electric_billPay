import { useEffect } from "react"
import "../Styles/Pages/edahab.scss"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useFormik } from "formik"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/redux/store"
import { toast } from "sonner"
import * as yup from "yup"
import Spinner from "@/components/Spinner"
import { list_user_by_phoneNumberFn } from "@/redux/slice/list_user_by_phone_number.slice"
import { transfer_by_edahabFn } from "@/redux/slice/transfer_by_edahab.slice"

function Edahab() {

  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const edahabState = useSelector((state: RootState) => state.transfer_by_edahab_slice);
  const list_user_by_phone_number = useSelector((state: RootState) => state.list_user_by_phoneNumber_Slice);
  const user = list_user_by_phone_number.data?.user;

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
      token: loginState.data.token || registerState.data.token
    },
    onSubmit(values) {
      const data = {
        phone_number: values.phone_number,
        amount: values.amount,
        secret_key: values.secret_key,
        token: values.token
      }
      dispatch(transfer_by_edahabFn(data));
    },
    validationSchema: yup.object({
      phone_number: yup.string().min(10, "Phone number must be 10 characters").max(10, "Phone number must be 10 characters").required("Phone number is required!"),
      amount: yup.string().matches(/^\d+$/, "Amount must be a valid digit").min(1, "You can only send money between $1 --- $99").max(2, "You can only send money between $1 --- $99").required("amount is required!"),
      secret_key: yup.string().matches(/^\d+$/, "Secret key must be a valid digit").min(4, "Secret key must be 4 characters").max(4, "Secret key must be 4 characters").required("Secret key is required!")
    })
  });

  useEffect(() => {
    if(edahabState.data.isSuccess) {
      toast.success(edahabState.data.Message);
      formik.resetForm();
    }
    if(edahabState.error) {
      toast.error(edahabState.error);
    }
  }, [edahabState])

  useEffect(() => {
    if(list_user_by_phone_number.data.isSuccess) {
      toast.success(list_user_by_phone_number.data.Message);
    }
    if(list_user_by_phone_number.error) {
      toast.error(list_user_by_phone_number.error);
    }
  }, [list_user_by_phone_number])

  return (
    <div className="edahab">
      <div className="edahab_form">
        <form onSubmit={formik.handleSubmit}>
          <div className="find_user">
          <div className="input-box bg-white dark:bg-black">
            Phone number
            <div className="flex gap-8">
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} placeholder="Enter user phone number" name="phone_number" value={formik.values.phone_number} readOnly />
            <Button disabled={list_user_by_phone_number.loading} onClick={() => {
                formik.setFieldTouched("phone_number", true, true)
                if(!formik.errors.phone_number && formik.values.phone_number) {
                  dispatch(list_user_by_phoneNumberFn({
                    phone_number: formik.values.phone_number,
                    token: loginState.data.token || registerState.data.token
                  }))
                }
              }} type="button">{list_user_by_phone_number.loading ? <Spinner />: "Search"}</Button>
            </div>
            <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
                    {user ? <div className="user grid gap-5 text-center">
                      <div className="profile">
                        {user?.profile ? <img className="m-auto w-[100px] h-[100px] rounded-full object-cover" src={user.profile} />: user?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{user.first_name[0].toUpperCase()}</h2>: null}
                      </div>
                      <div className="name text-[1.2rem]">{user?.first_name} {user?.last_name}</div>
                      <div className="phone_number text-[2rem] font-bold">{user?.phone_number}</div>
                    </div>: null}
            <div className="input-box">
            Amount
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="amount" value={formik.values.amount} placeholder="Enter money amount" />
            <p className="text-red-500 font-bold">{formik.touched.amount && formik.errors.amount}</p>
            </div>
            <div className="input-box">
              Secret key
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="secret_key" value={formik.values.secret_key} placeholder="Enter secret key" />
            <p className="text-red-500 font-bold">{formik.touched.secret_key && formik.errors.secret_key}</p>
            </div>
            <Button type="submit">{edahabState.loading ? <Spinner />: "Send"}</Button>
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

export default Edahab
