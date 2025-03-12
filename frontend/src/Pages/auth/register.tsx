import { Button } from "@/components/ui/button"
import "../../Styles/Pages/auth/register.scss"
import { Link } from "react-router-dom"
import { FaPlus } from "react-icons/fa6";
import { useRef, useState } from "react";
import axios from "axios"
import Spinner from "@/components/Spinner";
import { IoPerson } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { IoLockClosed } from "react-icons/io5";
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

function Register() {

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
                data.append("upload_preset", "store for test")
                data.append("cloud_name", "dux4c1p8b")
                const res = await axios.post("https://api.cloudinary.com/v1_1/dux4c1p8b/image/upload", data);
    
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

  return (
    <div className="register">
      <form className="frame">
        <div className="generate_profile" style={{border: img ? "": "1px solid #bbb"}}>
            {loading ? <Spinner />: img ? <img src={img} />: <h2 className="text-[1.2rem] font-bold">profile</h2>}
            <input onChange={upload} ref={fileInput} type="file" style={{display: "none"}} />
            <button onClick={() => fileInput.current?.click()} type="button"><FaPlus /></button>
        </div>
        <div className="head">
          <h2>Sign up</h2>
        </div>
        <div className="center">
        <div className="user_detail">
        <div className="input-box">
            <input type="text" placeholder="First name" />
            <div className="icon"><IoPerson /></div>
        </div>
        <div className="input-box">
            <input type="text" placeholder="Last name" />
            <div className="icon"><IoPerson /></div>
        </div>
        </div>
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="State" />
            </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Select on of these states</SelectLabel>
                        <SelectItem value="marodijeh">Marodijeh</SelectItem>
                        <SelectItem value="sool">Sool</SelectItem>
                        <SelectItem value="sanaag">Sanaag</SelectItem>
                    <SelectItem value="sahil">Sahil</SelectItem>
                <SelectItem value="awdal">Awdal</SelectItem>
                <SelectItem value="togdheer">Togdheer</SelectItem>
            </SelectGroup>
        </SelectContent>
    </Select>
        <div className="input-box">
            <input type="text" placeholder="phone number" />
            <div className="icon"><MdLocalPhone /></div>
        </div>
        <div className="input-box">
            <input type="email" placeholder="Email" />
            <div className="icon"><MdEmail /></div>
        </div>
        <div className="input-box">
            <input type="password" placeholder="Password" />
            <div className="icon"><IoLockClosed /></div>
        </div>
        </div>
        <Button>Sign up</Button>
        <div className="footer">
          <p>Already have an account?</p>
          <Link to="/auth/sign_in">Sign in</Link>
        </div>
      </form>
    </div>
  )
}

export default Register