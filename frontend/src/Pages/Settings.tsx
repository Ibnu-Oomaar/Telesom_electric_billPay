import { MdOutlineLocationOn, MdOutlineMailOutline, MdOutlineManageAccounts } from "react-icons/md";
import "../Styles/Pages/settings.scss"
import { FiEdit, FiPhone } from "react-icons/fi";
import { FaCity } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { updateProfileFn } from "@/redux/slice/profile.slice";
import Spinner from "@/components/Spinner";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { useFormik } from "formik";
import * as yup from "yup"
import { TbBuildingEstate } from "react-icons/tb";
import { update_user_details_fn } from "@/redux/slice/update_user_details.slice";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch"
import { delete_userFn, deleteUser } from "@/redux/slice/delete_user.slice";
import { useNavigate } from "react-router-dom";
import { change_passwordFn } from "@/redux/slice/chnage_password.slice";
import { IoMdEyeOff } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { cloud_name, upload_preset } from "@/Helpers/cloudinary";
import { TiTick } from "react-icons/ti";
import { emailNotificationFn, resetEmailNotification } from "@/redux/slice/emailNotification.slice";
import { phone_numberNotificationFn, resetPhone_numberNotification } from "@/redux/slice/phone_numberNotification.slice";


function Settings() {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const loginState = useSelector((state: RootState) => state.loginSlice);
  const registerState = useSelector((state: RootState) => state.registerSlice);
  const changePasswordState = useSelector((state: RootState) => state.change_password_slice);
  const deleteUserState = useSelector((state: RootState) => state.delete_user_slice);
  const updateProfileState = useSelector((state: RootState) => state.updateProfileSlice);
  const updateUserDetailState = useSelector((state: RootState) => state.update_user_details_slice);
  const emailNotificationState = useSelector((state: RootState) => state.emailNotificationSlice);
  const phone_numberNotificationState = useSelector((state: RootState) => state.phone_numberNotificationSlice);
  const localImg = localStorage.getItem("profileImg");
  const user_details = localStorage.getItem("update_user_details");
  const details = user_details ? JSON.parse(user_details) : { user: {} };

  const [loading, setLoading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      try {
          const file = e.target.files;
          if(file && file[0]) {
              setLoading(true);
              const data = new FormData();
              data.append("file", file[0]);
              data.append("upload_preset", `${upload_preset}`);
              data.append("cloud_name", `${cloud_name}`);
              const res = await axios.post(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, data);
  
              if(res.data.secure_url) {
                  setLoading(false);
                  dispatch(updateProfileFn(res.data.secure_url));
              }
          }
          
      } catch (error) {
          console.log(error);
          setLoading(false);
      }
  }

  const formik = useFormik({
          initialValues: {
              first_name: "",
              last_name: "",
              state: "",
              phone_number: "",
              email: "",
              bio: ""
          },
          onSubmit(values) {
              const data = {
                  ...values
              }
              dispatch(update_user_details_fn(data));
          },
          validationSchema: yup.object({
              first_name: yup.string().min(3, "First name must be at least 3 characters").required("First name is required"),
              last_name: yup.string().min(3, "Last name must be at least 3 characters").required("Last name is required"),
              state: yup.string().required("State is required"),
              phone_number: yup.string().matches(/^\d{10}$/, "Phone number must be a valid digit & 10 characters").required("Phone number is required"),
              email: yup.string().email("Please enter a valid email").required("Email is required"),
              bio: yup.string().required("Bio is required")
          }),
      });

  const changePassword = useFormik({
          initialValues: {
              CurrentPassword: "",
              NewPassword: ""
          },
          onSubmit(values) {
              const data = {
                  ...values
              }
              dispatch(change_passwordFn(data));
          },
          validationSchema: yup.object({
              CurrentPassword: yup.string().min(8, "Current password must be at least 8 characters").required("Current password is required"),
              NewPassword: yup.string().min(8, "New password must be at least 8 characters").required("New password is required")
          }),
      });

  useEffect(() => {
    if(updateProfileState.error) {
      toast.error(updateProfileState.error);
    }
  }, [updateProfileState])

  useEffect(() => {
    if(updateUserDetailState.error) {
      toast.error(updateUserDetailState.error);
    }
    if(updateUserDetailState.data.isSuccess) {
      formik.resetForm();
    }
  }, [updateUserDetailState])

  useEffect(() => {
    if(deleteUserState.error) {
      toast.error(deleteUserState.error);
    }
    if(deleteUserState.data.isSuccess) {
      toast.success(deleteUserState.data.Message);
    }
  }, [deleteUserState])

  useEffect(() => {
    if(changePasswordState.error) {
      toast.error(changePasswordState.error);
    }
    if(changePasswordState.data.isSuccess) {
      toast.success(changePasswordState.data.Message);
      changePassword.resetForm();
    }
  }, [changePasswordState])

  useEffect(() => {
    if(emailNotificationState.data.isSuccess) {
      toast.success(emailNotificationState.data.Message);
      dispatch(resetEmailNotification());
    }
    if(emailNotificationState.error) {
      toast.error(emailNotificationState.error);
    }
  }, [emailNotificationState])

  useEffect(() => {
    if(phone_numberNotificationState.data.isSuccess) {
      toast.success(phone_numberNotificationState.data.Message);
      dispatch(resetPhone_numberNotification());
    }
    if(phone_numberNotificationState.error) {
      toast.error(phone_numberNotificationState.error);
    }
  }, [phone_numberNotificationState])

  const [hint, setHint] = useState(false);

  const [showEmailNotification, setShowEmailNotification] = useState(true);
  const [showPhoneNumberNotification, setShowPhoneNumberNotification] = useState(false);

  const emailNotification = (checked: boolean) => {
    setShowEmailNotification(checked);
    localStorage.setItem("localEmailNotification", JSON.stringify(checked));
    dispatch(emailNotificationFn(checked));
  }

  useEffect(() => {
  const savedValue = localStorage.getItem("localEmailNotification");
  if (savedValue !== null) {
    setShowEmailNotification(JSON.parse(savedValue));
  }
}, []);


  const phone_numberNotification = (checked: boolean) => {
    setShowPhoneNumberNotification(checked);
    localStorage.setItem("localPhone_numberNotification", JSON.stringify(checked));
    dispatch(phone_numberNotificationFn(checked));
  }

  useEffect(() => {
  const savedValue = localStorage.getItem("localPhone_numberNotification");
  if (savedValue !== null) {
    setShowPhoneNumberNotification(JSON.parse(savedValue));
  }
}, []);


  const [showEmail, setShowEmail] = useState(false);

  return (
    <div className="settings">
      <div className="page_a">
        <div className="container">
          <div className="user">
            <div className="profile" style={{border: localImg ? "none": loginState.data?.user?.profile ? "none": registerState.data?.user?.profile ? "none": "1px solid #bbb"}}>
              {loading ? <Spinner />: localImg ? <img src={localImg} />: loginState.data?.user?.profile ? <img src={loginState.data.user.profile} />: registerState.data?.user?.profile ? <img src={registerState.data.user.profile} />: <div>{details.user?.first_name ? <h2 className="flex justify-center items-center text-[5rem] font-bold border-none">{details.user.first_name[0].toUpperCase()}</h2>: loginState.data?.user?.first_name ? <h2 className="flex justify-center items-center text-[5rem] font-bold border-none">{loginState.data?.user.first_name[0].toUpperCase()}</h2>: registerState.data?.user?.first_name ? <h2 className="flex justify-center items-center text-[5rem] font-bold border-none">{registerState.data?.user.first_name[0].toUpperCase()}</h2>: null}</div>}
              <div onClick={() => fileInput.current?.click()} className="w-7 h-7 rounded-full flex justify-center items-center dark:text-white text-black bg-white dark:bg-black absolute z-[2] left-[0] right-[0] m-auto bottom-[-5rem] top-10 cursor-pointer"><input ref={fileInput} onChange={upload} accept="image/*" type="file" style={{display: "none"}} /><FiEdit /></div>
            </div>
            <div className="name">
              <div className="top">
              <h2>
              {details.user?.first_name && details.user?.last_name ? <h2 className="flex gap-2">{details.user.first_name} {details.user.last_name} {details.user?.role === "ADMIN" ? <div className="role w-4 h-4 bg-[#4fd0ed] rounded-full text-white"><TiTick /></div>: null}</h2>: loginState.data?.user?.first_name && loginState.data?.user?.last_name ? <h2 className="flex gap-2">{loginState.data.user.first_name} {loginState.data.user.last_name} {loginState.data?.user?.role === "ADMIN" ? <div className="role w-4 h-4 bg-[#4fd0ed] rounded-full text-white"><TiTick /></div>: null}</h2>: registerState.data?.user?.first_name && registerState.data?.user?.last_name ? <h2 className="flex gap-2">{registerState.data.user.first_name} {registerState.data.user.last_name} {registerState.data?.user?.role === "ADMIN" ? <div className="role w-4 h-4 bg-[#4fd0ed] rounded-full text-white"><TiTick /></div>: null}</h2>: null}
              </h2>
              <h2 className="text-gray-400">{loginState.data?.user?.stripeCustomerId || registerState.data?.user?.stripeCustomerId}</h2>
              </div>
            </div>
          </div>
          <div className="part border-b-2">
            <h1>Bio</h1>
            <div className="bio">
            {details.user?.bio ? details.user.bio: loginState.data?.user?.bio ? loginState.data.user.bio: registerState.data?.user?.bio ? registerState.data.user.bio: <h2>No bio discription</h2>}
            </div>
          </div>
          <div className="part border-b-2">
            <h1>About</h1>
            <div className="section">
            <div className="name">
            <h2 className="text-gray-500 select-none"><FiPhone className="text-[1.2rem]" />Phone:</h2>
            <h2>+252 {details.user?.phone_number ? details.user.phone_number.slice(1, 10): loginState.data?.user?.phone_number ? loginState.data.user.phone_number.slice(1, 10): registerState.data?.user?.phone_number.slice(1, 10)}</h2>
            </div>
              <div className="name">
                <h2 className="text-gray-500 select-none"><MdOutlineMailOutline className="text-[1.2rem]" />Email: </h2>
                {
                  showEmail ? <div className="email">
                    <h2>{details.user?.email ? details.user.email: loginState.data?.user?.email ? loginState.data.user.email: registerState.data?.user?.email }</h2>
                    <FaEye onClick={() => setShowEmail(false)} className="icon" />
                  </div>: <div className="email">
                 <h2>{loginState.data?.user?.email ? <h2>{loginState.data.user.email.slice(0, 2)} {"*".repeat(10)} {loginState.data.user.email.slice(loginState.data.user.email.length - 12, loginState.data.user.email.length - 10)}{loginState.data.user.email.slice(loginState.data.user.email.length - 10, loginState.data.user.email.length)}</h2>: registerState.data?.user?.email ? <h2>{registerState.data.user.email.slice(0, 2)} {"*".repeat(10)} {registerState.data.user.email.slice(registerState.data.user.email.length - 12, registerState.data.user.email.length - 10)}{registerState.data.user.email.slice(registerState.data.user.email.length - 10, registerState.data.user.email.length)}</h2>: details?.user?.email ? <h2>{details.user.email.slice(0, 2)} {"*".repeat(10)} {details.user.email.slice(details.user.email.length - 12, details.user.email.length - 10)}{details.user.email.slice(details.user.email.length - 10, details.user.email.length)}</h2>: null}</h2>
                <IoMdEyeOff onClick={() => setShowEmail(true)} className="icon" />
                  </div>
                }
              </div>
            </div>
          </div>
          <div className="part border-b-2">
            <h1>Address</h1>
            <div className="section">
              <div className="name">
              <h2 className="text-gray-500 select-none"><MdOutlineLocationOn className="text-[1.2rem]" />Country:</h2>
              <h2>somaliland</h2>
              </div>
              <div className="name">
              <h2 className="text-gray-500 select-none"><FaCity className="text-[1.2rem]" />State:</h2>
              <h2>{details.user?.state ? details.user.state : loginState.data?.user?.state ? loginState.data.user.state: registerState.data?.user?.state}</h2>
              </div>
              <h2></h2>
            </div>
          </div>
        </div>
      </div>
      <div className="page_b bg-gray-50 dark:bg-gray-900">
        <div className="middle">
          <div className="piece h-[50vh] bg-white dark:bg-black">
            <h2 className="flex items-center gap-2">Account <MdOutlineManageAccounts className="text-[1.8rem]" /></h2>
          <div className="account">
            <h1>Payment information:</h1>
            <div className="flex justify-between">
              Email Notifications <Switch checked={showEmailNotification} onCheckedChange={emailNotification} />
            </div>
            <div className="flex justify-between">
              Phone Number Notifications <Switch checked={showPhoneNumberNotification} onCheckedChange={phone_numberNotification} />
            </div>
          </div>
          <div className="account">
            <h1>Account information:</h1>
            <button onClick={() => setHint(true)} className="text-red-500 hover:underline">Change Password</button>
          <AlertDialog>
            <AlertDialogTrigger className="text-red-600 hover:underline">Delete Account</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account
                  and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                  dispatch(delete_userFn()),
                  dispatch(deleteUser());
                  navigate("/");
                  window.location.reload();
                  }}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog> 
          </div>
          </div>
          <div className="piece bg-white dark:bg-black">
            <h2 className="flex items-center gap-2">Edit profile <FiEdit className="text-[1.3rem]" /></h2>
              <div className="edit_profile">
            <Tabs defaultValue="account" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger onClick={() => setHint(false)} style={{background: hint ? "#e80000": "", color: hint ? "#fff": ""}} value="password">Password</TabsTrigger>
      </TabsList>
        <form onSubmit={formik.handleSubmit}>
      <TabsContent value="account">
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription className="grid gap-4">
              Make changes to your account here. Click save when you're done.
              <div className="header">
                <div className="input-box">
                  <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="first_name" value={formik.values.first_name} placeholder="First name" />
                  <p className="text-red-500 font-bold">{formik.touched.first_name && formik.errors.first_name}</p>
                </div>
                <div className="input-box">
                  <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="last_name" value={formik.values.last_name} placeholder="Last name" />
                  <p className="text-red-500 font-bold">{formik.touched.last_name && formik.errors.last_name}</p>
                </div>
              </div>
                <div className="input-box">
                        <Select onValueChange={(value) => formik.setFieldValue("state", value)}>
                          <SelectTrigger className="border shadow-sm">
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
               <p className="text-red-500 font-bold">{formik.touched.state && formik.errors.state}</p>
                        </div>
                <div className="input-box">
                  <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="phone_number" value={formik.values.phone_number} placeholder="Phone number" />
                  <p className="text-red-500 font-bold">{formik.touched.phone_number && formik.errors.phone_number}</p>
                </div>
              <div className="input-box">
                  <Input onBlur={formik.handleBlur} onChange={formik.handleChange} name="email" value={formik.values.email} placeholder="Email" />
                  <p className="text-red-500 font-bold">{formik.touched.email && formik.errors.email}</p>
                </div>
                <div className="input-box">
                  <Textarea className="h-[80px]" onBlur={formik.handleBlur} onChange={formik.handleChange} name="bio" value={formik.values.bio} placeholder="Bio" />
                  <p className="text-red-500 font-bold">{formik.touched.bio && formik.errors.bio}</p>
                </div>
            </CardDescription>
          </CardHeader>
          <CardFooter className="grid">
            <Button disabled={updateUserDetailState.loading} type="submit">{updateUserDetailState.loading ? "Saving...": "Save"}</Button>
          </CardFooter>
        </Card>
      </TabsContent>
            </form>
            <form onSubmit={changePassword.handleSubmit}>
      <TabsContent value="password">
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>
              Change your password here. After saving, you'll be logged out.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <Label htmlFor="current">Current password</Label>
              <Input onBlur={changePassword.handleBlur} onChange={changePassword.handleChange} name="CurrentPassword" value={changePassword.values.CurrentPassword} id="current" type="password" />
              <p className="text-red-500 font-bold">{changePassword.touched.CurrentPassword && changePassword.errors.CurrentPassword}</p>
            </div>
            <div className="space-y-1">
              <Label htmlFor="new">New password</Label>
              <Input onBlur={changePassword.handleBlur} onChange={changePassword.handleChange} name="NewPassword" value={changePassword.values.NewPassword} id="new" type="password" />
              <p className="text-red-500 font-bold">{changePassword.touched.NewPassword && changePassword.errors.NewPassword}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" disabled={changePasswordState.loading} type="submit">{changePasswordState.loading ? "Saving...": "Save password"}</Button>
          </CardFooter>
        </Card>
      </TabsContent>
            </form>
    </Tabs>
          </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings