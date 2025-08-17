import { Button } from "@/components/ui/button"
import "../Styles/Pages/forgot_password.scss"
import { useFormik } from "formik"
import * as yup from "yup"
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { forgot_password_fn, resetForgotPassword } from "@/redux/slice/forgot_password.slice";
import { useEffect } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import Spinner from "@/components/Spinner";

function Forgot_password() {

    const navigate = useNavigate();
    const forgotPasswordState = useSelector((state: RootState) => state.forgot_password_slice);
    const dispatch = useDispatch<AppDispatch>();

    const formik = useFormik({
        initialValues: {
            email: ""
        },
        onSubmit(value) {
            const data = {
                ...value
            }
            dispatch(forgot_password_fn(data.email.toLowerCase()));
        },
        validationSchema: yup.object({
            email: yup.string().email().required("email is required!")
        })
    });

    useEffect(() => {
        if(forgotPasswordState.error) {
            toast.error(forgotPasswordState.error);
        }
        if(forgotPasswordState.data.isSuccess) {
            toast.success(forgotPasswordState.data.Message);
            formik.resetForm();
            dispatch(resetForgotPassword());
            navigate("/auth/verify_code");
        }
    }, [forgotPasswordState])

  return (
    <div className="forget_password_container">
      <div className="card bg-white dark:bg-black">
        <h2>Forgot your password?</h2>
        <p>Enter your email and we will send you a link to reset
            <br /> your password.</p>
        <form onSubmit={formik.handleSubmit}>
            <div className="input-box">
                Email address
                <Input onBlur={formik.handleBlur} onChange={formik.handleChange} type="email" name="email" value={formik.values.email} placeholder="Enter your email" />
                <p className="text-red-500 font-bold">{formik.touched.email && formik.errors.email}</p>
            </div>
            <Button disabled={forgotPasswordState.loading} type="submit">{forgotPasswordState.loading ? <Spinner />: "Send"}</Button>
        </form>
      </div>
    </div>
  )
}

export default Forgot_password