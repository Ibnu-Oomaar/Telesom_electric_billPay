import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/header.scss"
import { GoSearch } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { logout } from "@/redux/slice/auth/login.slice";
import { MdEdit } from "react-icons/md";
import { HiLogout } from "react-icons/hi";
import { Theme } from "./theme";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@/components/ui/sheet"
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
  import { IoMenu } from "react-icons/io5";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Spinner from "./Spinner";
import { toast } from "sonner";
import { updateProfileFn } from "@/redux/slice/profile.slice";
import { Input } from "./ui/input";
import { useFormik } from "formik";
import * as yup from "yup"
import { update_role_Fn } from "@/redux/slice/update_role.slice";
import { get_all_users_Fn } from "@/redux/slice/list_all_users.slice";
  

function Header() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const updateProfileState = useSelector((state: RootState) => state.updateProfileSlice);
    const updateRoleState = useSelector((state: RootState) => state.update_role_Slice);
    const getAllUsersState = useSelector((state: RootState) => state.get_all_users_Slice);
    const profile = updateProfileState.data?.profile
    const user = loginState.data?.user
    
    const imgLocal = localStorage.getItem("profileImg");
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
                      user_id: loginState.data.user.id,
                      profile: res.data.secure_url,
                      token: loginState.data.token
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
        token: loginState.data.token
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

    useEffect(() => {
      if(updateProfileState.data.isSuccess) {
        toast.success(updateProfileState.data.Message);
        window.location.reload();
      }
      if(updateProfileState.error) {
        toast.error(updateProfileState.error)
      }
      if(updateRoleState.data.isSuccess) {
        toast.success(updateRoleState.data.Message);
        window.location.reload();
      }
      if(updateRoleState.error) {
        toast.error(updateRoleState.error)
      }
      if(getAllUsersState.data.isSuccess) {
        toast.success(getAllUsersState.data.Message);
      }
      if(getAllUsersState.error) {
        toast.error(getAllUsersState.error)
      }
    }, [updateProfileState.data.isSuccess,
      updateRoleState.data.isSuccess,
      getAllUsersState.data.isSuccess,
      updateProfileState.error,
      updateRoleState.error,
      getAllUsersState.error
    ]);


    const SHEET_SIDES = ["left"] as const

  return (
    <div className="header">
        <header className="bg-white dark:bg-black">
        <div className="sheet">
        {SHEET_SIDES.map((side) => 
        <Sheet key={side}>
            <SheetTrigger><IoMenu className="text-[2.5rem]" /></SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Are you absolutely sure?</SheetTitle>
                <SheetDescription>
                  This action cannot be undone. This will permanently delete your account
                  and remove your data from our servers.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
        </Sheet>)}
        </div>

            <nav>
            <form className="bg-black dark:bg-white">
                <input className="text-white dark:text-black" type="search" placeholder="What are you looking for?" />
                <button className="search_icon bg-white dark:bg-black"><GoSearch className="text-black dark:text-white text-[1.5rem]" /></button>
            </form>
            <Link className="dark:before:bg-white before:bg-black" to="/">Home</Link>
            <Link className="dark:before:bg-white before:bg-black" to="/contact">Contact</Link>
            <Link className="dark:before:bg-white before:bg-black" to="/services">Services</Link>
            <Link className="dark:before:bg-white before:bg-black" to="/about_us">About us</Link>
            <a className="dark:before:bg-white before:bg-black" href="#FAQs">FAQs</a>
            </nav>

            <div className="user_details">
            {loginState.data.isSuccess ? <div>{SHEET_SIDES.map((side) => 
              <Sheet key={side}>
              <SheetTrigger><div className="logo" style={{border: profile?.profile ? "none": user?.profile ? "none": "1px solid #bbb"}}>
                {loading ? <Spinner />: imgLocal ? <img src={imgLocal} />: profile?.profile ? <img src={profile.profile} />: user?.profile ? <img src={user.profile} />: <h2 className="text-[1.5rem] font-bold">{user.first_name[0].toUpperCase()}</h2>}
            </div></SheetTrigger>
                <SheetContent side={side}>
                  <SheetHeader>
                  <div className="grid gap-4">
                  <div className="grid gap-8">
                    <div className="w-[100px] h-[100px] m-auto rounded-full flex justify-center items-center select-none relative" style={{border: profile?.profile ? "none": user?.profile ? "none": "1px solid #bbb"}}>
                    {loading ? <Spinner />: imgLocal ? <img className="w-full h-full object-cover rounded-full" src={imgLocal} />: profile?.profile ? <img className="w-full h-full object-cover rounded-full" src={profile.profile} />: user?.profile ? <img className="w-full h-full object-cover rounded-full" src={user.profile} />: <h2 className="text-[4rem] font-bold">{user.first_name[0].toUpperCase()}</h2>}
                    <div onClick={() => fileInput.current?.click()} className="w-7 h-7 rounded-full flex justify-center items-center text-white bg-black absolute z-[2] left-[0] right-[0] m-auto bottom-[-5rem] top-10 cursor-pointer"><input ref={fileInput} onChange={upload} type="file" style={{display: "none"}} /><MdEdit /></div>
                    </div>
                    <div className="name text-center">
                        <h2 className="font-bold text-[1.5rem] leading-[1.5rem]">{user.first_name}</h2>
                        <p>{user.email}</p>
                    </div>
                    </div>
                  {loginState.data?.user?.role === "ADMIN" ? <Dialog>
                  <DialogTrigger asChild><Button className="w-full">Invite member</Button></DialogTrigger>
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
                          <Button disabled={getAllUsersState.loading} onClick={() => dispatch(get_all_users_Fn({ email: formik.values.email, token: formik.values.token }))} className="bg-green-600 hover:bg-green-700 text-white" type="button">Invite</Button>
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
                    <div className="w-[100px] h-[100px] m-auto rounded-full overflow-hidden flex justify-center items-center select-none relative" style={{border: profile?.profile ? "none": user?.profile ? "none": "1px solid #bbb"}}>
                    {getAllUsersState.data?.user?.profile ? <img className="w-full h-full object-cover" src={getAllUsersState.data?.user?.profile} />: <h2>No user found!</h2>}
                    </div>
                    <div className="name text-center">
                        <h2 className="font-bold text-[1.5rem] leading-[1.5rem]">{getAllUsersState.data?.user?.first_name}</h2>
                        <p>{getAllUsersState.data?.user?.email}</p>
                    </div>
                    <Button className="bg-green-600 hover:bg-green-700 text-white" type="submit">are you sure</Button>
                    </div>: <img className="w-[70%] " src="404.png" />}
                          </div>
                        </form>
                        </div>
                      </DialogHeader>
                    </DialogContent>
                  </Dialog>: []}
                <Button className="bg-red-600 text-white hover:bg-red-700 h-[50px] text-[1.2rem]" onClick={() => dispatch(logout())}><HiLogout />Logout</Button>
                </div>
              </SheetHeader>
            </SheetContent>
          </Sheet>)}</div>: <div className="btn">
              <Button onClick={() => navigate("/auth/sign_in")} className="sign_in" variant="ghost">Sign in</Button>
              <Button onClick={() => navigate("/auth/sign_up")} className="sign_up">Sign up</Button>
            </div>}
            <div className="theme">
            <Theme />
            </div>
            </div>
            
        </header>
    </div>
  )
}

export default Header