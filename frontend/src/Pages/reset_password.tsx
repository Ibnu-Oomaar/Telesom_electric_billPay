import { Button } from "@/components/ui/button"
import "../Styles/Pages/reset_password.scss"
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import * as yup from "yup"
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { IoMdEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { reset_password_fn } from "@/redux/slice/reset_password.slice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import Spinner from "@/components/Spinner";

function ResetPassword() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const resetPasswordState = useSelector((state: RootState) => state.reset_password_slice);
    const email = localStorage.getItem("verify");

    const [eye, setEye] = useState(false);
    const visibleEye = () => {
        setEye((prev) => !prev);
    }
    
    const [AnotherEye, AnotherSetEye] = useState(false);
    const AnotherVisibleEye = () => {
        AnotherSetEye((prev) => !prev);
    }

    const formik = useFormik({
        initialValues: {
          email: "",
          new_password: "",
          confirm_password: ""
        },
        onSubmit(value) {
          const data = {
            email: email!,
            new_password: value.new_password,
            confirm_password: value.confirm_password
          }
          dispatch(reset_password_fn(data));
        },
        validationSchema: yup.object({
            new_password: yup.string().min(8, "New password must be at least 8 characters").required("New password is required"),
            confirm_password: yup.string().oneOf([yup.ref("new_password")], "passwords must match").min(8, "Confirm password must be at least 8 characters").required("Confirm password is required")
        })
    });

    useEffect(() => {
        if(resetPasswordState.error) {
          toast.error(resetPasswordState.error);
        }
        if(resetPasswordState.data.isSuccess) {
          toast.success(resetPasswordState.data.Message);
          formik.resetForm();
          localStorage.removeItem("verify");
          navigate("/auth/sign_in");
        }
      }, [resetPasswordState])


  return (
    <div className="reset-password">
      <div className="reset bg-white dark:bg-black">
        <form onSubmit={formik.handleSubmit}>
            <div className="catch">
            New password
            <div className="input-box">
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} type={`${eye ? "text": "password"}`} name="new_password" value={formik.values.new_password} placeholder="New password" />
            <div className="icon cursor-pointer" onClick={visibleEye}>{eye ? <FaEye className="text-[1.3rem]" />: <IoMdEyeOff className="text-[1.3rem]" />}</div>
            </div>
            <p className="text-red-500 font-bold">{formik.touched.new_password && formik.errors.new_password}</p>
            </div>
            <div className="catch">
            Confirm password
            <div className="input-box">
            <Input onBlur={formik.handleBlur} onChange={formik.handleChange} type={`${AnotherEye ? "text": "password"}`} name="confirm_password" value={formik.values.confirm_password} placeholder="Confirm password" />
            <div className="icon cursor-pointer" onClick={AnotherVisibleEye}>{AnotherEye ? <FaEye className="text-[1.3rem]" />: <IoMdEyeOff className="text-[1.3rem]" />}</div>
            </div>
            <p className="text-red-500 font-bold">{formik.touched.confirm_password && formik.errors.confirm_password}</p>
            </div>
        <Button disabled={resetPasswordState.loading} type="submit">{resetPasswordState.loading ? <Spinner />: "Save"}</Button>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword