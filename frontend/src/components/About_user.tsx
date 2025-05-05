import { useNavigate } from "react-router-dom";
import "../Styles/Components/about_user.scss"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { logout } from "@/redux/slice/auth/login.slice";
import { BiEdit, BiMessageAltMinus } from "react-icons/bi";
import { HiLogout } from "react-icons/hi";
  import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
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
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Spinner from "./Spinner";
import { toast } from "sonner";
import { updateProfileFn } from "@/redux/slice/profile.slice";
import { Input } from "./ui/input";
import { useFormik } from "formik";
import * as yup from "yup"
import { update_role_Fn } from "@/redux/slice/update_role.slice";
import { list_user_by_email_Fn } from "@/redux/slice/list_user_by_email.slice";
import { MdNotificationsActive } from "react-icons/md";
import { FcInvite } from "react-icons/fc";
import { IoMdContacts, IoMdSettings } from "react-icons/io";
import { Textarea } from "./ui/textarea";
import { create_awakeningFn } from "@/redux/slice/create_awakening_message.slice";
import { Theme } from "./theme";
  

function About_user() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const registerState = useSelector((state: RootState) => state.registerSlice);
    const updateProfileState = useSelector((state: RootState) => state.updateProfileSlice);
    const updateRoleState = useSelector((state: RootState) => state.update_role_Slice);
    const getAllUsersState = useSelector((state: RootState) => state.list_user_by_email_Slice);
    const createAwakeningState = useSelector((state: RootState) => state.create_awakening_slice);
    const localImg = localStorage.getItem("profileImg");
    const login = loginState.data?.user
    const register = registerState.data?.user
    
    const [loading, setLoading] = useState(false);
    const fileInput = useRef<HTMLInputElement>(null);
    const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const file = e.target.files;
            if(file && file[0]) {
                setLoading(true);
                const data = new FormData();
                data.append("file", file[0]);
                data.append("upload_preset", "store for test")
                data.append("cloud_name", "dux4c1p8b")
                const res = await axios.post("https://api.cloudinary.com/v1_1/dux4c1p8b/image/upload", data);
    
                if(res.data.secure_url) {
                    setLoading(false);
                    dispatch(updateProfileFn({
                      profile: res.data.secure_url,
                      token: loginState.data.token || registerState.data.token
                    }));
                }
            }
            
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const formik = useFormik({
      initialValues: {
        email: "",
        role: "",
        token: loginState.data.token || registerState.data.token
      },
      onSubmit(value) {
        const data = {
          email: value.email,
          role: value.role,
          token: value.token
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
          text: value.text,
          link: value.link,
          token: value.token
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
        toast.success(createAwakeningState.data.Message)
        Awakening.resetForm();
      }
      if(createAwakeningState.error) {
        toast.error(createAwakeningState.error)
      }
      if(updateProfileState.data.isSuccess) {
        window.location.reload();
      }
      if(updateProfileState.error) {
        toast.error(updateProfileState.error)
      }
      if(updateRoleState.data.isSuccess) {
        window.location.reload();
      }
      if(updateRoleState.error) {
        toast.error(updateRoleState.error)
      }
    }, [updateProfileState.data.isSuccess,
      updateRoleState.data.isSuccess,
      createAwakeningState.data.isSuccess,
      createAwakeningState.error,
      updateProfileState.error,
      updateRoleState.error,
    ]);

  return (
    <div className="about_user">
        <Popover>
          <PopoverTrigger>
          <div className="logo" style={{border: localImg ? "none": login?.profile ? "none": register?.profile ? "none": "1px solid #bbb"}}>
          {loading ? <Spinner />: localImg ? <img src={localImg} />: login?.profile ? <img src={login.profile} />: register?.profile ? <img src={register.profile} />: <div>{login?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{login.first_name[0].toUpperCase()}</h2>: register?.first_name ? <h2 className="w-[50px] h-[50px] flex justify-center items-center text-[2rem] font-bold border-none">{register.first_name[0].toUpperCase()}</h2>: null}</div>}
      </div>
          </PopoverTrigger>
          <PopoverContent>
          <div className="grid gap-4">
            <div className="grid gap-8">
              <div className="w-[100px] h-[100px] m-auto rounded-full flex justify-center items-center select-none relative" style={{border: localImg ? "none": login?.profile ? "none": register?.profile ? "none": "1px solid #bbb"}}>
              {loading ? <Spinner />: localImg ? <img className="w-full h-full object-cover rounded-full" src={localImg} />: login?.profile ? <img className="w-full h-full object-cover rounded-full" src={login.profile} />: register?.profile ? <img className="w-full h-full object-cover rounded-full" src={register.profile} />: <div>{login?.first_name ? <h2 className="text-[5rem] font-bold">{login.first_name[0].toUpperCase()}</h2>: register?.first_name ? <h2 className="text-[5rem] font-bold">{register.first_name[0].toUpperCase()}</h2>: null}</div>}
              <div onClick={() => fileInput.current?.click()} className="w-7 h-7 rounded-full flex justify-center items-center dark:text-white text-black bg-white dark:bg-black absolute z-[2] left-[0] right-[0] m-auto bottom-[-5rem] top-10 cursor-pointer"><input ref={fileInput} onChange={upload} type="file" style={{display: "none"}} /><BiEdit /></div>
              </div>
              <div className="name text-center">
              <div>{login?.first_name ? <h2>{login.first_name}</h2>: register?.first_name ? <h2>{register.first_name}</h2>: null}</div>
                  <p><div>{login?.email ? <h2>{login.email}</h2>: register?.email ? <h2>{register.email}</h2>: null}</div></p>
              </div>
              </div>
            {login?.role === "ADMIN" || register?.role === "ADMIN" ? <Dialog>
            <DialogTrigger asChild><Button className="rounded-full flex justify-start"><FcInvite />Invite member</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    <DialogTitle>Search by email address</DialogTitle>
                    <DialogDescription>Enter an email to invite a new member.</DialogDescription>
                  </DialogTitle>
                  <div>
                  <form className="grid gap-2" onSubmit={formik.handleSubmit}>
                  <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} name="email" type="email" placeholder="Email" />
                    <Button disabled={getAllUsersState.loading} onClick={() => dispatch(list_user_by_email_Fn({ email: formik.values.email, token: formik.values.token }))} className="bg-green-600 hover:bg-green-700 text-white" type="button">{getAllUsersState.loading ? <Spinner />: "Invite"}</Button>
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
              <div className="name text-center">
                  <h2 className="font-bold text-[1.5rem] leading-[1.5rem]">{getAllUsersState.data?.user?.first_name}</h2>
                  <p>{getAllUsersState.data?.user?.email}</p>
              </div>
              <Button className="bg-green-600 hover:bg-green-700 text-white" type="submit">are you sure</Button>
              </div>: <img className="w-[70%] " src="/404.png" />}
                    </div>
                  </form>
                  </div>
                </DialogHeader>
              </DialogContent>
            </Dialog>: []}
            <Dialog>
              <DialogTrigger className="grid">{login?.role === "ADMIN" || register?.role === "ADMIN" ? <Button className="rounded-full flex justify-start"><MdNotificationsActive />Awakening</Button>: null}</DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Message regarding payment due</DialogTitle>
                  <DialogDescription>
                  <form onSubmit={Awakening.handleSubmit} className="grid gap-4">
                  <Textarea onBlur={Awakening.handleBlur} onChange={Awakening.handleChange} name="text" value={Awakening.values.text}  placeholder="text" />
                  <p className="text-red-600 font-bold">{Awakening.touched.text && Awakening.errors.text}</p>
                  <Input onBlur={Awakening.handleBlur} onChange={Awakening.handleChange} name="link" value={Awakening.values.link} placeholder="add link (optional)" />
                  <Button disabled={createAwakeningState.loading} type="submit">{createAwakeningState.loading ? "Loading...": "Save"}</Button>
                  </form>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          <Button onClick={() => navigate("/settings")} className="rounded-full flex justify-start"><IoMdSettings />Setting</Button>
          <Button className="rounded-full flex justify-start"><BiMessageAltMinus />Inbox</Button>
          <Button className="rounded-full flex justify-start"><IoMdContacts />Contacts</Button>
          <div className="theme flex justify-center items-center">
          <Theme />
          </div>
          <Button variant={"destructive"} className="h-[45px] rounded-full text-[1.2rem]" onClick={() =>{ dispatch(logout()), navigate("/")}}><HiLogout />Logout</Button>
          </div>
          </PopoverContent>
        </Popover>
        </div>
  )
}

export default About_user