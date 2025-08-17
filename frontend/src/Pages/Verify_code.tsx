import "../Styles/Pages/verify_code.scss"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
  } from "@/components/ui/input-otp"  
import { Button } from "@/components/ui/button"
import { useFormik } from "formik"
import * as yup from "yup"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/redux/store"
import { resetVerifyCode, verify_code_fn } from "@/redux/slice/verify_code.slice"
import { useEffect } from "react"
import { toast } from "sonner"
import { useNavigate } from "react-router-dom"
import Spinner from "@/components/Spinner"

function VerifyCode() {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const verifyCodeState = useSelector((state: RootState) => state.verify_code_slice);
  const email = localStorage.getItem("verify");
  const formik = useFormik({
    initialValues: {
      email: "",
      code: ""
    },
    onSubmit(value) {
      const data = {
        ...value,
        email: email!,
      }
      dispatch(verify_code_fn(data));
    },
    validationSchema: yup.object({
      code: yup.string().matches(/^\d+$/, "Code must be a valid digit").length(6, "Code must be 6 digits").required("Code is required!")})
    });
    
    useEffect(() => {
      if(verifyCodeState.error) {
        toast.error(verifyCodeState.error);
      }
      if(verifyCodeState.data.isSuccess) {
        toast.success(verifyCodeState.data.Message);
        formik.resetForm();
        dispatch(resetVerifyCode());
        navigate("/auth/reset_password");
    }
  }, [verifyCodeState])

  return (
    <div className="verify_code">
      <div className="verify bg-white dark:bg-black">
      <div className="code_intro">
        <h2>Check your email for the code</h2>
          <p>
            We've sent a 6-digit code to your email to verify your identity.
            <br /> Enter the code below to reset your password.
          </p>
      </div>

        <form onSubmit={formik.handleSubmit}>
        <div className="digits">
          <InputOTP maxLength={6} onChange={(value) => formik.setFieldValue("code", value)} onBlur={() => formik.setFieldTouched("code", true)} name="code" value={formik.values.code}>
            <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
            </InputOTPGroup>
        <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
        </InputOTP>
        </div>

        <p className="text-red-500 font-bold text-center">{formik.touched.code && formik.errors.code}</p>

        <Button disabled={verifyCodeState.loading} type="submit" className="text-white bg-green-600 hover:bg-green-700">{verifyCodeState.loading ? <Spinner />: "Verify"}</Button>
        </form>
      </div>
    </div>
  )
}

export default VerifyCode