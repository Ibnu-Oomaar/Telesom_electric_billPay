import { Link, useNavigate } from "react-router-dom";
import "../Styles/Components/Header.scss"
import { GoSearch } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { logout } from "@/redux/slice/auth/login.slice";
import { MdEdit } from "react-icons/md";
import { HiLogout } from "react-icons/hi";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { Theme } from "./theme";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@/components/ui/sheet"
  import { IoMenu } from "react-icons/io5";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Spinner from "./Spinner";
import { toast } from "sonner";
import { updateProfileFn } from "@/redux/slice/profile.slice";
  

function Header() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const loginState = useSelector((state: RootState) => state.loginSlice);
    const updateProfileState = useSelector((state: RootState) => state.updateProfileSlice);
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
                const res = await axios.post("https://api.cloudinary.com/v1_1/dux4c1p8b/image/upload", data, 
                {
                  headers: {
                    "Content-Type": "multipart/form-data",
                  },
                }
              );
    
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

    useEffect(() => {
      if(updateProfileState.data.isSuccess) {
        toast.success(updateProfileState.data.Message);
      }
    }, [updateProfileState.data.isSuccess])


  return (
    <div className="header">
        <header className="bg-white dark:bg-black">
        <div className="sheet">
        <Sheet>
            <SheetTrigger><IoMenu className="text-[2.5rem]" /></SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Are you absolutely sure?</SheetTitle>
                <SheetDescription>
                  This action cannot be undone. This will permanently delete your account
                  and remove your data from our servers.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
        </Sheet>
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
            {loginState.data.isSuccess ? <Popover>
            <PopoverTrigger><div className="logo" style={{border: user?.profile ? "none": "1px solid #bbb"}}>
                {loading ? <Spinner />: imgLocal ? <img src={imgLocal} />: profile?.profile ? <img src={profile.profile} />: user?.profile ? <img src={user.profile} />: <h2 className="text-[1.5rem] font-bold">{user.first_name[0].toUpperCase()}</h2>}
            </div>
            </PopoverTrigger>
                <PopoverContent className="grid gap-4">
                    <div className="grid gap-8">
                    <div className="w-[100px] h-[100px] m-auto rounded-full flex justify-center items-center select-none relative" style={{border: user?.profile ? "none": "1px solid #bbb"}}>
                    {loading ? <Spinner />: imgLocal ? <img className="w-full h-full object-cover rounded-full" src={imgLocal} />: profile?.profile ? <img className="w-full h-full object-cover rounded-full" src={profile.profile} />: user?.profile ? <img className="w-full h-full object-cover rounded-full" src={user.profile} />: <h2 className="text-[4rem] font-bold">{user.first_name[0].toUpperCase()}</h2>}
                    <div onClick={() => fileInput.current?.click()} className="w-7 h-7 rounded-full flex justify-center items-center text-white bg-black absolute z-[2] left-[0] right-[0] m-auto bottom-[-5rem] top-10 cursor-pointer"><input ref={fileInput} onChange={upload} type="file" style={{display: "none"}} /><MdEdit /></div>
                    </div>
                    <div className="name text-center">
                        <h2 className="font-bold text-[1.5rem] leading-[1.5rem]">{user.first_name}</h2>
                        <p>{user.email}</p>
                    </div>
                    </div>
                <Button onClick={() => dispatch(logout())}><HiLogout />Logout</Button>
                </PopoverContent>
            </Popover>: <div className="btn">
              <Button onClick={() => navigate("/auth/sign_in")} className="sign_in" variant="ghost">Sign in</Button>
              <Button onClick={() => navigate("/auth/sign_up")} className="sign_up">Sign up</Button>
            </div>}
            <Theme />
            </div>
            
        </header>
    </div>
  )
}

export default Header