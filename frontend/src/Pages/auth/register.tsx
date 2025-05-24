import { Button } from "@/components/ui/button"
import "../../Styles/Pages/auth/register.scss"
import { Link, useNavigate } from "react-router-dom"
import { FaPlus } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import axios from "axios"
import Spinner from "@/components/Spinner";
import { IoPerson } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { MdLocalPhone } from "react-icons/md";
import { TbBuildingEstate } from "react-icons/tb";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {useFormik} from "formik"
import * as yup from "yup"
import {useDispatch, useSelector} from "react-redux"
import { AppDispatch, RootState } from "@/redux/store";
import { registerFn } from "@/redux/slice/auth/register.slice";
import { toast } from "sonner";
import { FaEye } from "react-icons/fa";
import { IoMdEyeOff } from "react-icons/io";
import { cloud_name, upload_preset } from "@/Helpers/cloudinary";


function Register() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const registerState = useSelector((state: RootState) => state.registerSlice);

    const [eye, setEye] = useState(false);
    const visibleEye = () => {
    setEye((prev) => !prev)
    }

    const [AnotherEye, AnotherSetEye] = useState(false);
    const AnotherVisibleEye = () => {
        AnotherSetEye((prev) => !prev)
    }

    
    const formik = useFormik({
        initialValues: {
            first_name: "",
            last_name: "",
            state: "",
            phone_number: "",
            email: "",
            password: "",
            confirm_password: ""
        },
        onSubmit(values) {
            const data = {
                first_name: values.first_name,
                last_name: values.last_name,
                state: values.state,
                phone_number: values.phone_number,
                email: values.email,
                password: values.password,
                confirm_password: values.confirm_password,
                profile: img
            }
            dispatch(registerFn(data));
            navigate("/");
        },
        validationSchema: yup.object({
            first_name: yup.string().min(3, "First name must be at least 3 characters").required("First name is required"),
            last_name: yup.string().min(3, "Last name must be at least 3 characters").required("Last name is required"),
            state: yup.string().required("State is required"),
            phone_number: yup.string().required("Phone number is required and must be a number"),
            email: yup.string().email("Please enter a valid email").required("Email is required"),
            password: yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
            confirm_password: yup.string().oneOf([yup.ref("password")], "Passwords must match").min(8, "Confirm password must be at least 8 characters").required("Confirm password is required")
        }),
    });
 
    const [img, setImg] = useState("");
    const [loading, setLoading] = useState(false);
    const fileInput = useRef<HTMLInputElement>(null);
    const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const file = e.target.files;
            if(file && file[0]) {
                setLoading(true);
                const data = new FormData();
                data.append("file", file[0]);
                data.append("upload_preset", `${upload_preset}`)
                data.append("cloud_name", `${cloud_name}`)
                const res = await axios.post(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, data);
    
                if(res.data.secure_url) {
                    setImg(res.data.secure_url);
                    setLoading(false);
                }
            }
            
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }
    
    useEffect(() => {
        if(registerState.data.isSuccess) {
            toast.success(registerState.data.Message);
            formik.resetForm();
        }
        if(registerState.error) {
            toast.error(registerState.error);
        }
    }, [registerState, registerState.error]);


    return (
        <div className="register bg-white dark:bg-[#040D12]">
      <form className="frame" onSubmit={formik.handleSubmit}>
        <div className="generate_profile" style={{border: img ? "": "1px solid #bbb"}}>
            {loading ? <Spinner />: img ? <img src={img} />: formik.values?.first_name ? <h2 className="text-[4rem] font-bold">{formik.values.first_name[0].toUpperCase()}</h2>: <h2 className="text-center text-md">Upload your <br /> Profile</h2>}
            <input onChange={upload} ref={fileInput} type="file" style={{display: "none"}} />
            <button onClick={() => fileInput.current?.click()} type="button"><FaPlus /></button>
        </div>
        <div className="head">
          <h2>Sign up</h2>
        </div>
        <div className="center">
        <div className="user_detail">
        <div className="catch">
        <div className="input-box">
            <input value={formik.values.first_name} onBlur={formik.handleBlur} type="text" onChange={formik.handleChange} name="first_name" placeholder="First name" />
            <div className="icon"><IoPerson /></div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.first_name && formik.errors.first_name}</p>
        </div>
        <div className="catch">
        <div className="input-box">
            <input onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.last_name} name="last_name" type="text" placeholder="Last name" />
            <div className="icon"><IoPerson /></div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.last_name && formik.errors.last_name}</p>
        </div>
        <div className="catch">
        <div className="input-box">
        <Select onValueChange={(value) => formik.setFieldValue("state", value)}>
          <SelectTrigger>
            <SelectValue placeholder="State" />
                </SelectTrigger>
                    <SelectContent className="font-bold">
                        <SelectGroup>
                            <SelectLabel className="flex font-thin gap-4">Select on of these states <TbBuildingEstate /></SelectLabel>
                            <SelectItem value="marodijeh">Marodijeh</SelectItem>
                            <SelectItem value="sool">Sool</SelectItem>
                            <SelectItem value="sanaag">Sanaag</SelectItem>
                        <SelectItem value="sahil">Sahil</SelectItem>
                    <SelectItem value="awdal">Awdal</SelectItem>
                    <SelectItem value="togdheer">Togdheer</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.state && formik.errors.state}</p>
        </div>
        <div className="catch">
        <div className="input-box">
            <input type="text" onChange={formik.handleChange} onBlur={formik.handleBlur} name="phone_number" value={formik.values.phone_number} placeholder="phone number" />
            <div className="icon"><MdLocalPhone /></div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.phone_number && formik.errors.phone_number}</p>
        </div>
        </div>
        <div className="catch">
        <div className="input-box">
            <input value={formik.values.email} onBlur={formik.handleBlur} type="email" onChange={formik.handleChange} name="email" placeholder="Email" />
            <div className="icon"><MdEmail /></div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.email && formik.errors.email}</p>
        </div>
        <div className="catch">
        <div className="input-box">
            <input value={formik.values.password} onBlur={formik.handleBlur} type={`${eye ? "text": "password"}`} onChange={formik.handleChange} name="password" placeholder="Password" />
            <div className="icon cursor-pointer" onClick={visibleEye}>{eye ? <FaEye className="text-[1.3rem]" />: <IoMdEyeOff className="text-[1.3rem]" />}</div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.password && formik.errors.password}</p>
        </div>
        <div className="catch">
        <div className="input-box">
            <input value={formik.values.confirm_password} onBlur={formik.handleBlur} type={`${AnotherEye ? "text": "password"}`} onChange={formik.handleChange} name="confirm_password" placeholder="confirm password" />
            <div className="icon cursor-pointer" onClick={AnotherVisibleEye}>{AnotherEye ? <FaEye className="text-[1.3rem]" />: <IoMdEyeOff className="text-[1.3rem]" />}</div>
        </div>
        <p className="text-red-500 font-bold absolute">{formik.touched.confirm_password && formik.errors.confirm_password}</p>
        </div>
        <Button className="h-[40px] text-[1rem]" type="submit" style={{background: registerState.loading ? "#fff": "#000"}}>{registerState.loading ? <Spinner />: "Sign up"}</Button>
        <div className="form_footer">
          <p>Already have an account?</p>
          <Link to="/auth/sign_in">Sign in</Link>
        </div>
        </div>
      </form>
    </div>
  )
}

export default Register