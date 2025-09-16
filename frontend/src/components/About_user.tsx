import { useNavigate } from "react-router-dom";
import "../Styles/Components/about_user.scss"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { logout } from "@/redux/slice/auth/login.slice";
import { HiLogout } from "react-icons/hi";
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
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { useEffect } from "react";
import Spinner from "./Spinner";
import { toast } from "sonner";
import { Input } from "./ui/input";
import { useFormik } from "formik";
import * as yup from "yup"
import { resetUpdateRole, update_role_Fn } from "@/redux/slice/update_role.slice";
import { list_user_by_email_Fn, resetListUserByEmail } from "@/redux/slice/list_user_by_email.slice";
import { MdNotificationsActive } from "react-icons/md";
import { FcInvite } from "react-icons/fc";
import { IoMdSettings } from "react-icons/io";
import { Textarea } from "./ui/textarea";
import { create_awakeningFn, resetAwakening } from "@/redux/slice/create_awakening_message.slice";
import { regout } from "@/redux/slice/auth/register.slice";
import { TiTick } from "react-icons/ti";
import { logoutFn } from "@/redux/slice/auth/logout.slice";
import { googleLogOut } from "@/redux/slice/auth/google_callback.slice";
  

function About_user() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const updateRoleState = useSelector((state: RootState) => state.update_role_Slice);
    const getAllUsersState = useSelector((state: RootState) => state.list_user_by_email_Slice);
    const createAwakeningState = useSelector((state: RootState) => state.create_awakening_slice);
    const listUserByEmail = useSelector((state: RootState) => state.list_user_by_email_Slice);
    const localImg = localStorage.getItem("profileImg");
    const login = loginState.data?.user
    const register = registerState.data?.user
    const user_details = localStorage.getItem("update_user_details");
    const details = user_details ? JSON.parse(user_details) : { user: {} };

    const formik = useFormik({
      initialValues: {
        email: "",
        role: "",
        token: loginState.data.token || registerState.data.token
      },
      onSubmit(value) {
        const data = {
          ...value
        }
        dispatch(update_role_Fn(data));
      },
      validationSchema: yup.object({
        email: yup.string().email().required("email is required"),
        role: yup.string().required("role is required")
      })
    });

    const Awakening = useFormik({
      initialValues: {
        text: "",
        link: "",
        token: loginState.data.token || registerState.data.token
      },
      onSubmit(value) {
        const data = {
          ...value
        }
        dispatch(create_awakeningFn(data));
        localStorage.setItem("lastMessage", JSON.stringify(data));
      },
      validationSchema: yup.object({
        text: yup.string().required("text is required")
      })
    });

    useEffect(() => {
      if(createAwakeningState.data.isSuccess) {
        toast.success(createAwakeningState.data.Message);
        Awakening.resetForm();
        dispatch(resetAwakening());
      }
    }, [createAwakeningState.data.isSuccess])

    useEffect(() => {
      if(createAwakeningState.error) {
        toast.error(createAwakeningState.error);
      }
    }, [createAwakeningState.error])

    useEffect(() => {
      if(updateRoleState.data.isSuccess) {
        toast.success(updateRoleState.data.Message);
        formik.resetForm();
        dispatch(resetListUserByEmail());
        dispatch(resetUpdateRole());
      }
      if(updateRoleState.error) {
        toast.error(updateRoleState.error);
      }
    }, [updateRoleState.data.isSuccess, updateRoleState.error])

    useEffect(() => {
      if(listUserByEmail.data.isSuccess) {
        toast.success(listUserByEmail.data.Message);
      }
      if(listUserByEmail.error) {
        toast.error(listUserByEmail.error);
      }
    }, [listUserByEmail.data.isSuccess, listUserByEmail.error])

  return (
    <div className="about_user">
        <Popover>
          <PopoverTrigger> 
          <div className="pfp" style={{border: localImg ? "none": login?.profile ? "none": register?.profile ? "none": "1px solid #bbb"}}>
          {localImg ? <img src={localImg} />: login?.profile ? <img src={login.profile} />: register?.profile ? <img src={register.profile} />: <div>{details.user?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{details.user.first_name[0].toUpperCase()}</h2>: login?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{login.first_name[0].toUpperCase()}</h2>: register?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{register.first_name[0].toUpperCase()}</h2>: null}</div>}
      </div>
          </PopoverTrigger>
          <PopoverContent>
          <div className="grid gap-4">
            <div className="grid gap-4">
              <div className="w-[100px] h-[100px] m-auto rounded-full flex justify-center items-center select-none relative" style={{border: localImg ? "none": login?.profile ? "none": register?.profile ? "none": "1px solid #bbb"}}>
              {localImg ? <img className="w-full h-full object-cover rounded-full" src={localImg} />: login?.profile ? <img className="w-full h-full object-cover rounded-full" src={login.profile} />: register?.profile ? <img className="w-full h-full object-cover rounded-full" src={register.profile} />: <div>{details.user?.first_name ? <h2 className="flex justify-center items-center text-[5rem] font-bold border-none">{details.user.first_name[0].toUpperCase()}</h2>: login?.first_name ? <h2 className="text-[5rem] font-bold">{login.first_name[0].toUpperCase()}</h2>: register?.first_name ? <h2 className="text-[5rem] font-bold">{register.first_name[0].toUpperCase()}</h2>: null}</div>}
              </div>
              <div className="name text-center">
              <div>{login?.first_name && login?.last_name ? <h2 className="text-[1.5rem] font-bold">{login.first_name} {login.last_name}</h2>: register?.first_name && register.last_name ? <h2 className="text-[1.5rem] font-bold">{register.first_name} {register.last_name}</h2>: null}</div>
              </div>
              </div>
            {login?.role === "ADMIN" || register?.role === "ADMIN" ? 
            <AlertDialog>
              <AlertDialogTrigger asChild><Button className="rounded-full flex justify-start"><FcInvite />Invite member</Button></AlertDialogTrigger>
              <AlertDialogContent>
                  <form className="grid gap-4" onSubmit={formik.handleSubmit}>
                <AlertDialogHeader>
                  <AlertDialogTitle>Search by email address</AlertDialogTitle>
                  <AlertDialogDescription className="grid gap-2">
                  Enter an email to invite a new member.
                  <div className="grid gap-2">
                  <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} name="email" type="email" placeholder="Email" />
                    <Button disabled={getAllUsersState.loading} onClick={() => dispatch(list_user_by_email_Fn({ email: formik.values.email, token: formik.values.token }))} className="bg-green-600 hover:bg-green-700 text-white" type="button">{getAllUsersState.loading ? "Inventing...": "Invite"}</Button>
                  </div>
                  <p className="text-red-500 font-bold">{formik.touched.email && formik.errors.email}</p>
                  <Select onValueChange={(value) => formik.setFieldValue("role", value)}>
                    <SelectTrigger className="w-[30%] border">
                      <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Roles</SelectLabel>
                          <SelectItem value="USER">User</SelectItem>
                          <SelectItem value="ADMIN">Admin</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <p className="text-red-500 font-bold">{formik.touched.role && formik.errors.role}</p>
                    <div className="flex justify-center items-center">
                    {getAllUsersState.data.user ? getAllUsersState.loading ? <Spinner />: 
              <div className="grid gap-8">
              <div className="w-[100px] h-[100px] m-auto rounded-full overflow-hidden flex justify-center items-center select-none relative" style={{border: getAllUsersState.data?.user?.profile ? "none": "1px solid #bbb"}}>
              {getAllUsersState.data?.user?.profile ? <img className="w-full h-full object-cover" src={getAllUsersState.data?.user?.profile} />: <h2 className="text-[5rem] font-bold">{getAllUsersState.data?.user.first_name[0]?.toUpperCase()}</h2>}
              </div>
              <div className="name text-center grid gap-1">
                  <h2 className="flex m-auto gap-2 font-bold text-[1.5rem] leading-[1.5rem]">{getAllUsersState.data?.user?.first_name} {getAllUsersState.data?.user?.role === "ADMIN" ? <div className="role w-4 h-4 bg-[#4fd0ed] rounded-full text-white"><TiTick /></div>: null}</h2>
                  <p>{getAllUsersState.data?.user?.email}</p>
              </div>
              </div>: <img className="w-[70%] " src="/404.png" />}
                    </div>
                  </div>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction disabled={updateRoleState.loading} type="submit">Continue</AlertDialogAction>
                </AlertDialogFooter>
                  </form>
              </AlertDialogContent>
            </AlertDialog>: []}
            <AlertDialog>
              <AlertDialogTrigger className="grid">{login?.role === "ADMIN" || register?.role === "ADMIN" ? <Button className="rounded-full flex justify-start"><MdNotificationsActive />Awakening</Button>: null}</AlertDialogTrigger>
                <AlertDialogContent>
                    <form className="grid gap-4" onSubmit={Awakening.handleSubmit}>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Message regarding payment due</AlertDialogTitle>
                    <AlertDialogDescription>
                  <div className="grid gap-4">
                  <Textarea onBlur={Awakening.handleBlur} onChange={Awakening.handleChange} name="text" value={Awakening.values.text}  placeholder="text" />
                  <p className="text-red-600 font-bold">{Awakening.touched.text && Awakening.errors.text}</p>
                  <Input onBlur={Awakening.handleBlur} onChange={Awakening.handleChange} name="link" value={Awakening.values.link} placeholder="add link (optional)" />
                  </div>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction disabled={createAwakeningState.loading} type="submit">{createAwakeningState.loading ? "Saving...": "Save"}</AlertDialogAction>
                  </AlertDialogFooter>
                  </form>
                </AlertDialogContent>
              </AlertDialog>
          <Button onClick={() => navigate("/settings")} className="rounded-full flex justify-start"><IoMdSettings />Setting</Button>
          {loginState.data.isSuccess ? <Button variant={"destructive"} className="mt-12 h-[45px] rounded-full text-[1.2rem]" onClick={() =>{ dispatch(logout()), dispatch(googleLogOut()), dispatch(logoutFn()), navigate("/")}}><HiLogout />Logout</Button>: registerState.data.isSuccess && <Button variant={"destructive"} className="mt-12 h-[45px] rounded-full text-[1.2rem]" onClick={() =>{ dispatch(regout()), dispatch(logoutFn()), navigate("/")}}><HiLogout />Logout</Button>}
          </div>
          </PopoverContent>
        </Popover>
        </div>
  )
}

export default About_user