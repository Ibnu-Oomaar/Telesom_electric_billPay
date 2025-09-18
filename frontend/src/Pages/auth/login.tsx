import { Button } from "@/components/ui/button"
import "../../Styles/Pages/auth/login.scss"
import { Link, useNavigate } from "react-router-dom"
import { MdEmail } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useFormik } from "formik";
import * as yup from "yup"
import { loginFn } from "@/redux/slice/auth/login.slice";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FaEye } from "react-icons/fa";
import { IoMdEyeOff } from "react-icons/io";
import { GoogleLogin } from "@react-oauth/google";
import { googleFn } from "@/redux/slice/auth/google_callback.slice";

function Login() {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const googleState = useSelector((state: RootState) => state.googleSlice);

  const [eye, setEye] = useState(false);
  const visibleEye = () => {
    setEye((prev) => !prev);
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    onSubmit(value) {
      const data = {
        ...value
      }
      dispatch(loginFn(data));
    },
    validationSchema: yup.object({
      email: yup.string().email().required("Email is required"),
      password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required")
    })
  });
  
  useEffect(() => {
       if(loginState.data.isSuccess) {
          toast.success(loginState.data.Message);
          formik.resetForm();
          navigate("/");
       }
       if(loginState.error) {
           toast.error(loginState.error);
       }
  }, [loginState]);

  useEffect(() => {
       if(googleState.data.isSuccess) {
          toast.success(googleState.data.Message);
          navigate("/");
          window.location.reload();
       }
       if(googleState.error) {
           toast.error(googleState.error);
       }
  }, [googleState]);

  return (
    <div className="login bg-white dark:bg-[#040D12]">
      <form className="frame" onSubmit={formik.handleSubmit}>
        <div className="head">
          <h2>Sign in</h2>
        </div>
        <div className="center">
          <div className="catch relative">
          <div className="input-box">
            <input onChange={formik.handleChange} onBlur={formik.handleBlur} name="email" value={formik.values.email} type="email" placeholder="Email" />
            <div className="icon"><MdEmail className="text-[1.1rem]" /></div>
          </div>
          <p className="text-red-500 font-bold absolute top-14">{formik.touched.email && formik.errors.email}</p>
          </div>
          <div className="catch relative">
          <div className="input-box">
          <input value={formik.values.password} onBlur={formik.handleBlur} type={eye ? "text": "password"} onChange={formik.handleChange} name="password" placeholder="Password" />
            <div className="icon cursor-pointer" onClick={visibleEye}>{eye ? <FaEye className="text-[1.3rem]" />: <IoMdEyeOff className="text-[1.3rem]" />}</div>
          </div>
          <p className="text-red-500 font-bold absolute top-14">{formik.touched.password && formik.errors.password}</p>
          </div>
        </div>
        <div className="forgot-password">
          <Link to="/auth/forgot_password">Forgot password</Link>
        </div>
        <div className="grid gap-4">
          <Button className="text-[1rem] bg-black dark:bg-white text-white dark:text-black" type="submit">{loginState.loading ? "Loading...": "Sign in"}</Button>
        <GoogleLogin onSuccess={(credentialResponse) => {
          if (credentialResponse.credential) {
            dispatch(googleFn(credentialResponse.credential));
          } else {
            toast.error("No credential returned from Google");
          }
          }}
        onError={() => toast.error("Login failed")}/>
        </div>
        <div className="form_footer">
          <p>Don't have an account?</p>
          <Link to="/auth/sign_up">Sign up</Link>
        </div>
      </form>
    </div>
  )
}

export default Login